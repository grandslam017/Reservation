// ============================================================
// THE GRAND SLAM SERVICES - SAVE INVOICE & RECEIPT TO GOOGLE DRIVE
// Unified Rule:
//   1. รายการที่ 1: ช่วงเวลา 08.00-16.00 (250.00 บาท/ชม.)
//   2. รายการที่ 2: ช่วงเวลา 16.00-23.00 (350.00 บาท/ชม.)
//   3. รายการที่ 3+: โปรโมชั่น (ราคา != 250 และ != 350 หรือมีโน้ตโปรโมชั่น/ครึ่งราคา แยกบรรทัดตามราคาจริง)
// - ยึดวันที่และช่วงเวลาที่ลูกค้าเข้าใช้งานจริง (time_slot ในวันที่เล่น) แม้เลื่อนเวลาข้ามช่วงเรต 250 <-> 350
// - ดึงข้อมูลตรงจากตาราง bookings ใน Supabase เพื่อป้องกันปัญหาตัวเลขหารเฉลี่ย (เช่น 278.57) และแก้ปัญหา ""...""
// ============================================================

function saveDailyInvoiceToDrive() {
  saveInvoiceForDateToDrive(null);
}

/**
 * สร้างและบันทึกใบแจ้งหนี้ + ใบเสร็จรับเงิน PDF ลง Google Drive
 * @param {string|null} targetDateStr รูปแบบ 'YYYY-MM-DD' (ถ้าไม่ระบุ จะดึงวันที่ล่าสุดจาก daily_invoices หรือเมื่อวานตามเวลาไทย)
 */
function saveInvoiceForDateToDrive(targetDateStr) {
  const FOLDER_ID = "1FCmr6Jar_IqbmcZyDwt8x1Gc9TlBirYw"; // โฟลเดอร์ "ใบแจ้งหนี้"
  const SUPABASE_URL = "https://eqwmodrhorcbwsshbepg.supabase.co";
  const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxd21vZHJob3JjYndzc2hiZXBnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyODUzOTQsImV4cCI6MjA5Nzg2MTM5NH0.KuvE9-4x9hHpp7D-uEyXriSC24Knzb9E9ls4K884pDY";

  const headers = {
    "apikey": SUPABASE_KEY,
    "Authorization": "Bearer " + SUPABASE_KEY
  };

  try {
    // 1. หาข้อมูลเอกสารล่าสุดจาก daily_invoices (เพื่อดึงวันที่เอกสาร เลขที่เอกสาร และโลโก้บริษัท)
    let invoiceDate = targetDateStr ? String(targetDateStr).trim() : "";
    let invoiceNo = invoiceDate ? invoiceDate.replace(/-/g, "") : "";
    let receiptNo = invoiceNo ? ("R." + invoiceNo) : "";
    let logoSrc = "";

    const invQuery = invoiceDate
      ? (SUPABASE_URL + "/rest/v1/daily_invoices?select=invoice_date,invoice_no,receipt_no,html_content&invoice_date=eq." + encodeURIComponent(invoiceDate) + "&limit=1")
      : (SUPABASE_URL + "/rest/v1/daily_invoices?select=invoice_date,invoice_no,receipt_no,html_content&order=invoice_date.desc&limit=1");

    const invRes = UrlFetchApp.fetch(invQuery, { method: "get", headers: headers, muteHttpExceptions: true });
    if (invRes.getResponseCode() === 200) {
      const invList = JSON.parse(invRes.getContentText() || "[]");
      if (invList.length > 0) {
        const inv = invList[0];
        if (!invoiceDate && inv.invoice_date) {
          invoiceDate = String(inv.invoice_date).split("T")[0].trim();
        }
        invoiceNo = inv.invoice_no || invoiceDate.replace(/-/g, "");
        receiptNo = inv.receipt_no || ("R." + invoiceNo);
        const sampleHtml = inv.receipt_html_content || inv.html_content || "";
        const logoMatch = sampleHtml.match(/<img[^>]+src="(data:image\/[^"]+)"/i);
        if (logoMatch && logoMatch[1]) {
          logoSrc = logoMatch[1];
        }
      }
    }

    // Fallback กรณีไม่พบแถวใน daily_invoices เลย: ใช้วันที่เมื่อวานตามเวลาไทย + ดึงโลโก้จากแถวก่อนหน้า
    if (!invoiceDate) {
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
      invoiceDate = Utilities.formatDate(yesterday, "Asia/Bangkok", "yyyy-MM-dd");
      invoiceNo = invoiceDate.replace(/-/g, "");
      receiptNo = "R." + invoiceNo;
    }

    if (!logoSrc) {
      const logoRes = UrlFetchApp.fetch(
        SUPABASE_URL + "/rest/v1/daily_invoices?select=html_content&order=invoice_date.desc&limit=1",
        { method: "get", headers: headers, muteHttpExceptions: true }
      );
      if (logoRes.getResponseCode() === 200) {
        const logoRows = JSON.parse(logoRes.getContentText() || "[]");
        if (logoRows.length > 0 && logoRows[0].html_content) {
          const m = logoRows[0].html_content.match(/<img[^>]+src="(data:image\/[^"]+)"/i);
          if (m && m[1]) logoSrc = m[1];
        }
      }
    }

    // 2. ดึงข้อมูลการจองจริงของวันนั้นจากตาราง bookings ใน Supabase (เลือกเฉพาะคอลัมน์ที่ใช้)
    const bookingsUrl = SUPABASE_URL + "/rest/v1/bookings?select=id,booking_date,time_slot,fee,status,admin_notes&booking_date=eq." + encodeURIComponent(invoiceDate) + "&order=time_slot.asc";
    const bookingsRes = UrlFetchApp.fetch(bookingsUrl, { method: "get", headers: headers, muteHttpExceptions: true });
    if (bookingsRes.getResponseCode() !== 200) {
      Logger.log("Error fetching bookings from Supabase: " + bookingsRes.getContentText());
      return;
    }

    const rawBookings = JSON.parse(bookingsRes.getContentText() || "[]");

    // 3. กรองเฉพาะรายการจองที่ยืนยันแล้ว (ไม่ cancelled, ไม่ pending_hold, ไม่ [ฝนตก], ไม่ใช่แถวตั้งค่าระบบ)
    const activeBookings = rawBookings.filter(function(b) {
      if (b.status === "cancelled" || b.status === "pending_hold") return false;
      const isSystemRow = (
        b.id === "00000000-0000-0000-0000-000000000001" ||
        b.id === "00000000-0000-0000-0000-000000000002" ||
        b.id === "00000000-0000-0000-0000-000000000003" ||
        b.time_slot === "config" || b.time_slot === "notepad" || b.time_slot === "booking_notice"
      );
      if (isSystemRow) return false;
      const notes = String(b.admin_notes || "");
      if (notes.indexOf("[ฝนตก]") !== -1 || notes.indexOf("[🌧️]") !== -1 || notes.indexOf("[งดให้บริการ]") !== -1 || b.is_rainout) return false;
      return true;
    });

    // 4. คำนวณรายได้แยกตามช่วงเวลาที่ใช้งานจริง + แยกโปรโมชั่น
    let dayHours = 0;
    let dayAmount = 0;
    let nightHours = 0;
    let nightAmount = 0;
    const promoByRate = {};

    activeBookings.forEach(function(b) {
      const slotStr = String(b.time_slot || "");
      let slotHours = 1;
      let startHr = 8;
      const slotMatch = slotStr.match(/(\d{1,2}):\d{2}\s*-\s*(\d{1,2}):\d{2}/);
      if (slotMatch) {
        const parsedStart = parseInt(slotMatch[1], 10);
        const parsedEnd = parseInt(slotMatch[2], 10);
        if (!isNaN(parsedStart)) startHr = parsedStart;
        if (!isNaN(parsedStart) && !isNaN(parsedEnd) && parsedEnd > parsedStart) {
          slotHours = parsedEnd - parsedStart;
        }
      }

      const rawFee = parseFloat(b.fee);
      const notes = String(b.admin_notes || "").toLowerCase();
      const isPromoNote = notes.indexOf("โปร") !== -1 || notes.indexOf("ครึ่งราคา") !== -1 || notes.indexOf("promo") !== -1;

      if (!isNaN(rawFee) && ((isPromoNote && rawFee >= 0) || (rawFee > 0 && rawFee !== 250 && rawFee !== 350))) {
        const unitRate = slotHours > 0 ? Math.round((rawFee / slotHours) * 100) / 100 : rawFee;
        const rateKey = String(unitRate);
        if (!promoByRate[rateKey]) {
          promoByRate[rateKey] = { rate: unitRate, hours: 0, amount: 0 };
        }
        promoByRate[rateKey].hours += slotHours;
        promoByRate[rateKey].amount += rawFee;
      } else if (startHr >= 8 && startHr < 16) {
        dayHours += slotHours;
        dayAmount += 250 * slotHours;
      } else {
        nightHours += slotHours;
        nightAmount += 350 * slotHours;
      }
    });

    // จัดเตรียมรายการสำหรับแสดงบนเอกสาร
    const lineItems = [];
    if (dayHours > 0) {
      lineItems.push({
        desc: "ค่าบริการสนามเทนนิส ช่วงเวลา 08.00-16.00",
        qty: dayHours,
        rate: 250,
        amount: dayAmount
      });
    }
    if (nightHours > 0) {
      lineItems.push({
        desc: "ค่าบริการสนามเทนนิส ช่วงเวลา 16.00-23.00",
        qty: nightHours,
        rate: 350,
        amount: nightAmount
      });
    }
    Object.keys(promoByRate)
      .sort(function(a, b) { return parseFloat(a) - parseFloat(b); })
      .forEach(function(key) {
        const p = promoByRate[key];
        if (p.hours > 0) {
          lineItems.push({
            desc: "โปรโมชั่น ค่าบริการสนามเทนนิส (" + formatBahtNumber(p.rate) + " บาท/ชม.)",
            qty: p.hours,
            rate: p.rate,
            amount: p.amount
          });
        }
      });

    if (lineItems.length === 0) {
      Logger.log("No active bookings for date " + invoiceDate + ". Skipping PDF creation.");
      return;
    }

    const totalAmount = lineItems.reduce(function(sum, item) { return sum + item.amount; }, 0);
    const thaiDate = formatThaiFullDate(invoiceDate);
    const thaiBahtText = convertNumberToThaiBaht(totalAmount);

    const invoiceHtml = buildCourtSummaryDocHtml("invoice", invoiceNo, thaiDate, lineItems, totalAmount, thaiBahtText, logoSrc);
    const receiptHtml = buildCourtSummaryDocHtml("receipt", receiptNo, thaiDate, lineItems, totalAmount, thaiBahtText, logoSrc);

    // 5. บันทึกไฟล์ PDF ลง Google Drive
    const folder = DriveApp.getFolderById(FOLDER_ID);

    const oldInv = folder.getFilesByName("Invoice_" + invoiceNo + ".pdf");
    while (oldInv.hasNext()) { oldInv.next().setTrashed(true); }
    const invBlob = Utilities.newBlob(invoiceHtml, "text/html", "Invoice_" + invoiceNo + ".html")
      .getAs("application/pdf")
      .setName("Invoice_" + invoiceNo + ".pdf");
    folder.createFile(invBlob);
    Logger.log("บันทึก Invoice_" + invoiceNo + ".pdf สำเร็จ! ยอดรวม: " + formatBahtNumber(totalAmount));

    const oldRec = folder.getFilesByName("Receipt_" + invoiceNo + ".pdf");
    while (oldRec.hasNext()) { oldRec.next().setTrashed(true); }
    const recBlob = Utilities.newBlob(receiptHtml, "text/html", "Receipt_" + invoiceNo + ".html")
      .getAs("application/pdf")
      .setName("Receipt_" + invoiceNo + ".pdf");
    folder.createFile(recBlob);
    Logger.log("บันทึก Receipt_" + invoiceNo + ".pdf สำเร็จ! ยอดรวม: " + formatBahtNumber(totalAmount));

  } catch (err) {
    Logger.log("เกิดข้อผิดพลาด: " + err.toString());
  }
}

function buildCourtSummaryDocHtml(docType, docNo, thaiDate, items, totalAmount, thaiBahtText, logoSrc) {
  const isReceipt = (docType === "receipt");
  const titleTh = isReceipt ? "ใบเสร็จรับเงิน" : "ใบแจ้งหนี้";
  const titleEn = isReceipt ? "RECEIPT" : "INVOICE";
  const logoImgHtml = logoSrc
    ? '<img src="' + logoSrc + '" alt="Logo" class="company-logo">'
    : '';

  const rowsHtml = items.map(function(item, idx) {
    return (
      '<tr>' +
      '  <td class="text-center font-bold">' + (idx + 1) + '</td>' +
      '  <td class="font-bold">' + escapeDocHtml(item.desc) + '</td>' +
      '  <td class="text-center font-bold">' + item.qty + '</td>' +
      '  <td class="text-right font-bold">' + formatBahtNumber(item.rate) + '</td>' +
      '  <td class="text-right font-bold">' + formatBahtNumber(item.amount) + '</td>' +
      '</tr>'
    );
  }).join("\n");

  return [
    '<!DOCTYPE html>',
    '<html lang="th">',
    '<head>',
    '  <meta charset="UTF-8">',
    '  <title>' + titleTh + ' / ' + titleEn + ' - The Grand Slam Services Co., Ltd.</title>',
    '  <link rel="preconnect" href="https://fonts.googleapis.com">',
    '  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    '  <link href="https://fonts.googleapis.com/css2?family=Prompt:wght@400;500;600;700&family=Sarabun:wght@400;500;600;700&display=swap" rel="stylesheet">',
    '  <style>',
    '    @page { size: A4 portrait; margin: 10mm; }',
    '    * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }',
    '    body { font-family: \'Sarabun\', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; margin: 0; padding: 20px; background-color: #f1f5f9; color: #000000; }',
    '    .font-prompt { font-family: \'Prompt\', \'Sarabun\', sans-serif; }',
    '    .invoice-card { max-width: 820px; margin: 0 auto; background: #ffffff; padding: 35px 40px; border-radius: 8px; border: 1px solid #cbd5e1; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.07); }',
    '    .header-table { width: 100%; border-collapse: collapse; border: none; margin-bottom: 20px; }',
    '    .header-table td { border: none; vertical-align: top; padding: 0; }',
    '    .company-logo { width: 85px; height: 85px; object-fit: contain; border-radius: 50%; border: 2px solid #fcd34d; margin-right: 16px; }',
    '    .company-name-th { font-size: 18px; font-weight: bold; color: #000000; margin: 0 0 4px 0; white-space: nowrap; }',
    '    .company-name-en { font-size: 13px; font-weight: bold; color: #d97706; margin: 0 0 8px 0; letter-spacing: 0.5px; white-space: nowrap; }',
    '    .company-info { font-size: 12px; line-height: 1.6; color: #000000; }',
    '    .company-info div { white-space: nowrap; }',
    '    .invoice-title { font-size: 26px; font-weight: 800; color: #000000; margin: 0; text-align: right; }',
    '    .invoice-subtitle { font-size: 13px; font-weight: bold; color: #d97706; margin: 0 0 12px 0; text-align: right; letter-spacing: 2px; }',
    '    .info-box { border: 1px solid #000000; border-radius: 6px; padding: 8px 12px; background: #ffffff; width: 250px; margin-left: auto; }',
    '    .info-box table { width: 100%; border-collapse: collapse; border: none; }',
    '    .info-box td { border: none; padding: 2px 0; font-size: 12px; color: #000000; }',
    '    .info-box .label { font-weight: 600; text-align: left; }',
    '    .info-box .value { font-weight: bold; text-align: right; }',
    '    .items-table { width: 100%; border-collapse: collapse; border: 1px solid #000000; margin-top: 25px; }',
    '    .items-table th { background-color: #f8fafc; border: 1px solid #000000; padding: 10px 8px; font-size: 13px; font-weight: bold; color: #000000; text-align: center; }',
    '    .items-table td { border: 1px solid #000000; padding: 12px 10px; font-size: 13px; color: #000000; }',
    '    .items-table .text-center { text-align: center; }',
    '    .items-table .text-left { text-align: left; }',
    '    .items-table .text-right { text-align: right; }',
    '    .items-table .font-bold { font-weight: bold; }',
    '    .tfoot-row td { background-color: #f8fafc; border: 1px solid #000000; padding: 12px 10px; font-weight: bold; font-size: 13px; }',
    '    .signature-container { margin-top: 110px; width: 280px; text-align: center; }',
    '    .signature-line { border-bottom: 1px solid #000000; height: 45px; margin-bottom: 8px; }',
    '    .signature-title { font-size: 13px; font-weight: bold; color: #000000; margin: 0; }',
    '    .signature-company { font-size: 12px; font-weight: 600; color: #000000; margin: 2px 0 0 0; }',
    '    .signature-date { font-size: 12px; font-weight: bold; color: #000000; margin: 4px 0 0 0; }',
    '    .system-footer { margin-top: 50px; padding-top: 15px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 11px; color: #000000; }',
    '    @media print {',
    '      body { background: #ffffff !important; padding: 0 !important; }',
    '      .invoice-card { border: none !important; box-shadow: none !important; padding: 0 !important; max-width: 100% !important; }',
    '    }',
    '  </style>',
    '</head>',
    '<body>',
    '  <div class="invoice-card">',
    '    <table class="header-table">',
    '      <tr>',
    (logoImgHtml ? '        <td style="width: 95px;">' + logoImgHtml + '</td>' : ''),
    '        <td>',
    '          <div class="company-name-th">บริษัท เดอะ แกรนด์สแลม เซอร์วิสเซส จำกัด</div>',
    '          <div class="company-name-en font-prompt">THE GRAND SLAM SERVICES CO., LTD.</div>',
    '          <div class="company-info">',
    '            <div><strong>เลขประจำตัวผู้เสียภาษี:</strong> 0105569192114</div>',
    '            <div><strong>ที่ตั้ง:</strong> 288/114 หมู่บ้าน เมอร์ราญาเพลส ซอย คู้บอน 34 ถนนคู้บอน</div>',
    '            <div>แขวงบางชัน เขตคลองสามวา กรุงเทพมหานคร 10510</div>',
    '            <div><strong>โทรศัพท์:</strong> 089-4932242</div>',
    '          </div>',
    '        </td>',
    '        <td style="width: 260px; text-align: right;">',
    '          <div class="invoice-title font-prompt">' + titleTh + '</div>',
    '          <div class="invoice-subtitle font-prompt">' + titleEn + '</div>',
    '          <div class="info-box">',
    '            <table>',
    '              <tr><td class="label">เลขที่เอกสาร:</td><td class="value">' + escapeDocHtml(docNo) + '</td></tr>',
    '              <tr><td class="label">วันที่:</td><td class="value">' + escapeDocHtml(thaiDate) + '</td></tr>',
    '            </table>',
    '          </div>',
    '        </td>',
    '      </tr>',
    '    </table>',
    '    <table class="items-table">',
    '      <thead>',
    '        <tr>',
    '          <th style="width: 50px;">ลำดับ</th>',
    '          <th>รายการ</th>',
    '          <th style="width: 100px;">จำนวนชม.</th>',
    '          <th style="width: 120px;">ราคา/ชม. (บาท)</th>',
    '          <th style="width: 130px;">จำนวนเงิน (บาท)</th>',
    '        </tr>',
    '      </thead>',
    '      <tbody>',
    rowsHtml,
    '      </tbody>',
    '      <tfoot>',
    '        <tr class="tfoot-row">',
    '          <td colspan="3"><span>จำนวนเงินตัวอักษร:</span><span class="font-bold" style="margin-left: 6px;">' + escapeDocHtml(thaiBahtText) + '</span></td>',
    '          <td class="text-right font-bold">ยอดรวมทั้งหมด:</td>',
    '          <td class="text-right font-bold" style="font-size: 15px;">' + formatBahtNumber(totalAmount) + '</td>',
    '        </tr>',
    '      </tfoot>',
    '    </table>',
    '    <div class="signature-container">',
    '      <div class="signature-line"></div>',
    '      <div class="signature-title font-prompt">ผู้มีอำนาจลงนาม</div>',
    '      <div class="signature-company">บริษัท เดอะ แกรนด์สแลม เซอร์วิสเซส จำกัด</div>',
    '      <div class="signature-date font-prompt">วันที่ ' + escapeDocHtml(thaiDate) + '</div>',
    '    </div>',
    '    <div class="system-footer">เอกสารนี้ออกโดยระบบบริหารจัดการ The Grand Slam Services Management System</div>',
    '  </div>',
    '</body>',
    '</html>'
  ].join("\n");
}

function escapeDocHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatBahtNumber(num) {
  const n = parseFloat(num) || 0;
  return n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function formatThaiFullDate(dateStr) {
  const parts = String(dateStr || "").split("-");
  if (parts.length !== 3) return dateStr;
  const thaiMonths = [
    "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
    "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
  ];
  const yr = parseInt(parts[0], 10) + 543;
  const mo = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  return day + " " + (thaiMonths[mo] || "") + " " + yr;
}

function convertNumberToThaiBaht(amount) {
  const num = parseFloat(amount);
  if (isNaN(num) || num === 0) return "ศูนย์บาทถ้วน";

  const txtNum = ["ศูนย์", "หนึ่ง", "สอง", "สาม", "สี่", "ห้า", "หก", "เจ็ด", "แปด", "เก้า"];
  const txtUnit = ["", "สิบ", "ร้อย", "พัน", "หมื่น", "แสน", "ล้าน"];

  function readGroup(numStr) {
    let out = "";
    const len = numStr.length;
    for (let i = 0; i < len; i++) {
      const n = parseInt(numStr.charAt(i), 10);
      const pos = len - i - 1;
      if (n !== 0) {
        if (pos === 1 && n === 1) out += "สิบ";
        else if (pos === 1 && n === 2) out += "ยี่สิบ";
        else if (pos === 0 && n === 1 && len > 1) out += "เอ็ด";
        else out += txtNum[n] + txtUnit[pos];
      }
    }
    return out;
  }

  function readInteger(intPartStr) {
    if (intPartStr === "0") return "";
    let result = "";
    let remaining = intPartStr;
    while (remaining.length > 0) {
      const take = remaining.length > 6 ? remaining.length - 6 : 0;
      const chunk = remaining.substring(take);
      remaining = remaining.substring(0, take);
      const text = readGroup(chunk);
      if (text) {
        result = text + (result ? "ล้าน" + result : "");
      } else if (result) {
        result = "ล้าน" + result;
      }
    }
    return result;
  }

  const fixed = Math.abs(num).toFixed(2);
  const parts = fixed.split(".");
  const intText = readInteger(String(parseInt(parts[0], 10)));
  const satang = parseInt(parts[1], 10);

  let finalStr = (num < 0 ? "ลบ" : "");
  finalStr += (intText ? intText + "บาท" : "ศูนย์บาท");
  if (satang === 0) {
    finalStr += "ถ้วน";
  } else {
    finalStr += readGroup(String(satang)) + "สตางค์";
  }
  return finalStr;
}
