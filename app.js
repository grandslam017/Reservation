// app.js - Core application logic for The Grand Slam Tennis Court Booking App

// Language Translations Dictionary
const translations = {
  th: {
    appTitle: "The Grand Slam Tennis Court",
    bookingTab: "จองสนาม & โค้ช",
    adminTab: "ผู้ดูแลระบบ (Admin)",
    mainCourtTitle: "ค่าบริการ",
    courtStatus: "08:00-16:00: 250 ฿/ชม. | 16:00-23:00: 350 ฿/ชม.",
    coachSelectLabel: "ความต้องการผู้ฝึกสอน (Coach Selection)",
    coachNo: "ไม่ต้องการโค้ช",
    coachYes: "ต้องการโค้ช",
    calendarTitle: "เลือกวันที่ต้องการเพิ่มความสุข",
    slotsTitle: "ตารางเวลาของวันที่",
    legendAvailable: "ว่าง",
    legendBooked: "จองแล้ว",
    legendSelected: "กำลังเลือก",
    slotAvailable: "ว่าง",
    slotBooked: "จองแล้ว",
    summaryTitle: "สรุปรายละเอียดการจอง",
    summaryCourt: "ค่าบริการสนาม (Court Rental Fee)",
    summaryTotal: "ยอดรวมทั้งสิ้น",
    btnBookNow: "ยืนยันการจองสนาม",
    modalBookTitle: "กรอกข้อมูลรายละเอียดผู้จอง",
    labelCustName: "ชื่อลูกค้า *",
    labelCustPhone: "เบอร์โทรศัพท์ติดต่อ *",
    labelCustEmail: "อีเมลสำหรับการยืนยันการจอง *",
    placeholderName: "เช่น หนูดี",
    placeholderPhone: "เช่น 089-4932242 (เบอร์แอดมิน)",
    placeholderEmail: "เช่น grandslamcourt@gmail.com",
    privacyRemark: "ผู้ใช้บริการอนุญาตให้เก็บข้อมูลส่วนบุคคลเพื่อใช้สำหรับสนามเทนนิสเท่านั้น",
    consentAllow: "อนุญาต",
    consentDisallow: "ไม่อนุญาต",
    btnCancel: "ยกเลิก",
    btnConfirm: "ยืนยัน",
    adminLoginTitle: "ผู้ดูแลระบบเข้าสู่ระบบ",
    labelPassword: "รหัสผ่านผู้ดูแลระบบ",
    placeholderPassword: "ป้อนรหัสผ่านผู้ดูแลระบบ",
    btnLogin: "เข้าสู่ระบบ",
    adminDashboardTitle: "แผงควบคุมผู้ดูแลระบบ (Dashboard)",
    statTotalRevenue: "รายได้รวมทั้งหมด",
    statTotalExpense: "รายจ่ายรวมทั้งหมด",
    statNetProfit: "กำไรสุทธิ",
    statOccupancy: "อัตราการจองสนาม",
    chartTrendTitle: "แนวโน้มรายรับ - รายจ่ายประจำเดือน",
    chartIncomeTitle: "สัดส่วนรายได้แยกตามหมวดหมู่",
    chartExpenseTitle: "สัดส่วนรายจ่ายแยกตามหมวดหมู่",
    supabaseConfigTitle: "เชื่อมต่อระบบ supabaseClient Backend",
    backupConfigTitle: "สำรองข้อมูล & ซิงก์ไปที่ Google Sheet",
    btnSaveConfig: "บันทึกการตั้งค่า",
    btnTestConfig: "ทดสอบการเชื่อมต่อ",
    adminMonthlyLocksTitle: "จัดการการเปิดจองรายเดือน (Monthly Authorization)",
    btnUnlockMonth: "อนุมัติเปิดจอง",
    btnLockMonth: "ปิดการจอง",
    txtStatusUnlocked: "เปิดให้จองแล้ว",
    txtStatusLocked: "ยังไม่เปิดให้จอง",
    lockedMonthTitle: "การจองสำหรับเดือนนี้ยังไม่เปิดให้บริการ",
    lockedMonthDesc: "กรุณาติดต่อเจ้าหน้าที่ หรือรอผู้ดูแลระบบอนุมัติเปิดระบบจองสำหรับเดือนนี้",
    ledgerTitle: "บันทึกรายรับ - รายจ่าย (แอดมิน)",
    labelTxDate: "วันที่ทำรายการ",
    labelTxType: "ประเภทรายการ",
    labelTxCategory: "หมวดหมู่",
    labelTxAmount: "จำนวนเงิน (บาท)",
    labelTxDesc: "คำอธิบายเพิ่มเติม",
    btnSaveTx: "บันทึกธุรกรรม",
    recentTxTitle: "ประวัติรายรับ-รายจ่ายล่าสุด",
    thTxDate: "วันที่",
    thTxType: "ประเภท",
    thTxCategory: "หมวดหมู่",
    thTxAmount: "จำนวนเงิน",
    thTxDesc: "รายละเอียด",
    thTxAction: "จัดการ",
    bookingMgrTitle: "ตารางสรุปการจองสนามเทนนิสทั้งหมด",
    thBookDate: "วันที่จอง",
    thBookTime: "เวลา",
    thBookCust: "ชื่อลูกค้า",
    thBookPhone: "เบอร์โทร",
    thBookCoach: "โค้ช",
    thBookFee: "ค่าบริการ",
    thBookAction: "จัดการ",
    btnCancelBooking: "ยกเลิกการจอง",
    btnLogout: "ออกจากระบบ",
    optIncome: "รายรับ",
    optExpense: "รายจ่าย",
    toastSuccessTitle: "สำเร็จ",
    toastErrorTitle: "เกิดข้อผิดพลาด",
    toastBookingSuccess: "ทำการจองสนามเรียบร้อยแล้ว!",
    toastBookingCollision: "บางช่วงเวลาที่เลือกถูกจองไปแล้ว กรุณาตรวจสอบแล้วเลือกใหม่อีกครั้ง",
    toastSelectSlot: "กรุณาเลือกช่วงเวลาที่ต้องการจองก่อน",
    toastFillRequired: "กรุณากรอกข้อมูลที่จำเป็นให้ครบถ้วน",
    toastInvalidEmail: "รูปแบบอีเมลไม่ถูกต้อง กรุณากรอกใหม่อีกครั้ง",
    toastLoginSuccess: "เข้าสู่ระบบแอดมินสำเร็จ",
    toastLoginFail: "รหัสผ่านไม่ถูกต้อง กรุณาลองใหม่อีกครั้ง",
    toastConfigSaved: "บันทึกการเชื่อมต่อ Google API เรียบร้อยแล้ว",
    toastTxSaved: "บันทึกธุรกรรมการเงินเรียบร้อยแล้ว",
    toastBookingCancelled: "ยกเลิกรายการจองสำเร็จ และหักล้างยอดรายได้แล้ว",
    toastTxDeleted: "ลบรายการธุรกรรมเรียบร้อยแล้ว",
    toastGasSyncing: "กำลังส่งอีเมลและบันทึกข้อมูลไปยัง Google Sheets...",
    toastGasSuccess: "ซิงก์ข้อมูลและส่งอีเมลยืนยันการจองเรียบร้อยแล้ว!",
    toastGasFail: "ส่งข้อมูล Google ล้มเหลว (ข้อมูลบันทึกในเครื่องปกติ)",
    txtNoCoach: "ไม่รับโค้ช",
    txtNeedCoach: "รับโค้ช",
    txtCourtRentalCat: "ค่าเช่าสนาม",
    txtVenueRentalCat: "ค่าเช่าสถานที่",
    txtCoachFeeCat: "ค่าโค้ช",
    txtUtilitiesCat: "ค่าน้ำค่าไฟ/สาธารณูปโภค",
    txtMaintenanceCat: "ค่าซ่อมบำรุงรักษา",
    txtSalariesCat: "เงินเดือนพนักงาน",
    txtCoachPayoutCat: "ค่าโค้ช",
    txtEquipmentPurchaseCat: "จัดซื้ออุปกรณ์",
    txtEquipmentShopCat: "ขายอุปกรณ์กีฬา (Shop)",
    txtCafeCat: "คาเฟ่ / ขนม (Snacks)",
    txtOtherIncomeCat: "รายรับอื่นๆ",
    txtOtherExpenseCat: "รายจ่ายอื่นๆ",
    confirmCancelBookingPrompt: "คุณต้องการยกเลิกการจองนี้ใช่หรือไม่? การจองจะถูกลบและเวลาจะถูกปล่อยให้จองใหม่",
    confirmDeleteTxPrompt: "คุณต้องการลบธุรกรรมนี้ใช่หรือไม่?",
    searchTab: "ตรวจสอบการจอง",
    searchViewTitle: "ค้นหาและสรุปรายการจองสนาม",
    searchViewDesc: "ใส่ชื่อ หรือเบอร์โทรศัพท์ของคุณที่ใช้จองสนามเพื่อสรุปวันเวลาและรายละเอียดการจองทั้งหมดของคุณ",
    searchPlaceholderName: "ระบุชื่อ-นามสกุล หรือเบอร์โทรศัพท์ (เช่น 0812345678)",
    btnSearch: "ค้นหา",
    thInvoiceNumber: "โน้ตเพิ่มเติม",
    thReceiptNumber: "หมายเลขใบเสร็จ"
  },
  en: {
    appTitle: "The Grand Slam Tennis Court",
    bookingTab: "Book Court & Coach",
    adminTab: "Admin Portal",
    mainCourtTitle: "Court Fees",
    courtStatus: "08:00-16:00: 250 ฿/hr | 16:00-23:00: 350 ฿/hr",
    coachSelectLabel: "Coach Selection",
    coachNo: "No Coach Required",
    coachYes: "Require Coach",
    calendarTitle: "Select date to increase happiness",
    slotsTitle: "Time Slots for",
    legendAvailable: "Available",
    legendBooked: "Booked",
    legendSelected: "Selected",
    slotAvailable: "Available",
    slotBooked: "Booked",
    summaryTitle: "Booking Summary",
    summaryCourt: "Court Rental Fee",
    summaryTotal: "Total Amount",
    btnBookNow: "Confirm Booking",
    modalBookTitle: "Enter Customer Information",
    labelCustName: "Customer Name *",
    labelCustPhone: "Contact Phone Number *",
    labelCustEmail: "Booking Confirmation Email *",
    placeholderName: "e.g. Nudee",
    placeholderPhone: "e.g. 089-4932242 (Admin's No.)",
    placeholderEmail: "e.g. grandslamcourt@gmail.com",
    privacyRemark: "The user allows personal data to be collected for tennis court usage only.",
    consentAllow: "Allow",
    consentDisallow: "Do not allow",
    btnCancel: "Cancel",
    btnConfirm: "Confirm",
    adminLoginTitle: "Admin Authentication",
    labelPassword: "Admin Password",
    placeholderPassword: "Enter admin password",
    btnLogin: "Login",
    adminDashboardTitle: "Admin Dashboard",
    statTotalRevenue: "Total Revenue",
    statTotalExpense: "Total Expenses",
    statNetProfit: "Net Profit",
    statOccupancy: "Court Occupancy Rate",
    chartTrendTitle: "Monthly Revenue vs. Expenses Trend",
    chartIncomeTitle: "Income Distribution by Category",
    chartExpenseTitle: "Expense Distribution by Category",
    supabaseConfigTitle: "Supabase Integration",
    backupConfigTitle: "Backup & Sync to Google Sheet",
    btnSaveConfig: "Save Settings",
    btnTestConfig: "Test Connection",
    adminMonthlyLocksTitle: "Monthly Booking Authorization Manager",
    btnUnlockMonth: "Unlock Booking",
    btnLockMonth: "Lock Booking",
    txtStatusUnlocked: "Unlocked",
    txtStatusLocked: "Locked",
    lockedMonthTitle: "Booking is not yet open for this month",
    lockedMonthDesc: "Please contact court staff or wait for the administrator to authorize booking.",
    ledgerTitle: "Income & Expense Ledger",
    labelTxDate: "Transaction Date",
    labelTxType: "Transaction Type",
    labelTxCategory: "Category",
    labelTxAmount: "Amount (THB)",
    labelTxDesc: "Additional Description",
    btnSaveTx: "Save Transaction",
    recentTxTitle: "Recent Financial Transactions",
    thTxDate: "Date",
    thTxType: "Type",
    thTxCategory: "Category",
    thTxAmount: "Amount",
    thTxDesc: "Description",
    thTxAction: "Action",
    bookingMgrTitle: "Tennis Court Bookings Manager",
    thBookDate: "Date",
    thBookTime: "Time Slot",
    thBookCust: "Customer Name",
    thBookPhone: "Phone",
    thBookCoach: "Coach",
    thBookFee: "Total Fee",
    thBookAction: "Action",
    btnCancelBooking: "Cancel Booking",
    btnLogout: "Log Out",
    optIncome: "Income",
    optExpense: "Expense",
    toastSuccessTitle: "Success",
    toastErrorTitle: "Error",
    toastBookingSuccess: "Court booking saved successfully!",
    toastBookingCollision: "Some selected slots are already booked. Please review and choose again.",
    toastSelectSlot: "Please select a time slot first.",
    toastFillRequired: "Please fill in all required fields.",
    toastInvalidEmail: "Invalid email format. Please check and try again.",
    toastLoginSuccess: "Logged in as Admin successfully",
    toastLoginFail: "Incorrect password. Please try again.",
    toastConfigSaved: "Google Apps Script configuration saved.",
    toastTxSaved: "Financial transaction saved.",
    toastBookingCancelled: "Booking cancelled and corresponding revenue removed.",
    toastTxDeleted: "Transaction deleted successfully.",
    toastGasSyncing: "Sending email and syncing data to Google Sheets...",
    toastGasSuccess: "Email sent and data synced to Google Sheets successfully!",
    toastGasFail: "Google sync failed (Data saved locally on this machine)",
    txtNoCoach: "No Coach",
    txtNeedCoach: "Coach Required",
    txtCourtRentalCat: "Court Rental",
    txtVenueRentalCat: "Venue Rental",
    txtCoachFeeCat: "Coach Fee",
    txtUtilitiesCat: "Utilities (Water/Electric)",
    txtMaintenanceCat: "Court Maintenance",
    txtSalariesCat: "Staff Salaries",
    txtCoachPayoutCat: "Coach Fee",
    txtEquipmentPurchaseCat: "Equipment Purchase",
    txtEquipmentShopCat: "Equipment Shop",
    txtCafeCat: "Cafe / Snacks",
    txtOtherIncomeCat: "Other Income",
    txtOtherExpenseCat: "Other Expense",
    confirmCancelBookingPrompt: "Are you sure you want to cancel this booking? This slot will become available again.",
    confirmDeleteTxPrompt: "Are you sure you want to delete this transaction?",
    searchTab: "My Bookings",
    searchViewTitle: "Search & Summarize Bookings",
    searchViewDesc: "Enter the customer name or phone number used for booking to see your reserved times and summary.",
    searchPlaceholderName: "Enter customer name or phone number (e.g. 0812345678)",
    btnSearch: "Search",
    thInvoiceNumber: "Admin Notes",
    thReceiptNumber: "Receipt No."
  }
};

// Helper: Parse YYYY-MM-DD cleanly as local Date without UTC midnight timezone shifting
function parseLocalDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return new Date();
  const parts = dateStr.split('T')[0].split('-').map(Number);
  if (parts.length < 3 || isNaN(parts[0]) || isNaN(parts[1]) || isNaN(parts[2])) {
    return new Date(dateStr);
  }
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

// Helper: Safely convert date string + slot time to Date object for sorting/comparison
function parseBookingDateTime(dateStr, slotStr) {
  if (!dateStr) return new Date(0);
  const startTime = (slotStr || '').split(' - ')[0] || '00:00';
  const timeParts = startTime.split(':').map(Number);
  const hh = String(isNaN(timeParts[0]) ? 0 : timeParts[0]).padStart(2, '0');
  const mm = String(isNaN(timeParts[1]) ? 0 : timeParts[1]).padStart(2, '0');
  const cleanDate = dateStr.split('T')[0];
  return new Date(`${cleanDate}T${hh}:${mm}:00`);
}

// Global App State
const state = {
  bookings: [],
  transactions: [],
  config: {
    supabaseUrl: "https://eqwmodrhorcbwsshbepg.supabase.co",
    supabaseKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxd21vZHJob3JjYndzc2hiZXBnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyODUzOTQsImV4cCI6MjA5Nzg2MTM5NH0.KuvE9-4x9hHpp7D-uEyXriSC24Knzb9E9ls4K884pDY",
    liffId: "2010398825-4Z3Ff2Gf",
    gasUrl: "https://script.google.com/macros/s/AKfycbz8OefERQJ5pIBVLz7BF7gPbOtsBIs-gQx1dpvJlLk4trnlvQ0RAAIs7pxsXWMOCJ_Udw/exec",
    webhookSecret: "GrandSlam@2026!SecureKey",
    rateDay: 250,              // 08:00 - 16:00
    rateNight: 350,            // 16:00 - 23:00 (Night rate updated to 350)
    advanceBookingMonths: 1,    // Default 1 (อนุญาตจองล่วงหน้า 1 เดือน)
    bookingNotice: ""
  },
  currentDate: new Date(),          // For calendar view navigations
  selectedDate: new Date(),         // Selected booking date
  selectedSlots: [],                // Array to store multiple selected time slots (e.g. ["09:00 - 10:00", "10:00 - 11:00"])
  requireCoach: false,              // Coach request flag
  language: "th",                  // Language: th or en
  isAdminLoggedIn: false,
  liffProfile: null,
  currentSlipData: null,
  lastSearchQuery: "",
  isFetchingBookings: false,
  autoRefreshTimer: null,
  currentHoldId: null,
  holdExpiresAt: null,
  holdTimerInterval: null,
  isTransitioningToInvoice: false
};

// UUID Generator (RFC 4122 Compliant v4)
// UUID Generator (RFC 4122 Compliant v4)
function generateUUID() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// Client Fingerprinting for Rate Limiting
function getClientFingerprint() {
  let fp = localStorage.getItem('client_fingerprint');
  if (!fp) {
    fp = 'fp_' + generateUUID();
    localStorage.setItem('client_fingerprint', fp);
  }
  return fp;
}

// Deterministic Object Key Sorter for signature integrity
function sortObjectKeys(obj) {
  if (obj === null || typeof obj !== 'object' || Array.isArray(obj)) {
    return obj;
  }
  const sorted = {};
  Object.keys(obj).sort().forEach(key => {
    sorted[key] = sortObjectKeys(obj[key]);
  });
  return sorted;
}

// Cryptographically Secure HMAC SHA-256 Generator using native SubtleCrypto
async function generateHMACSignature(message, secret) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: { name: "SHA-256" } },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    enc.encode(message)
  );
  return Array.from(new Uint8Array(signature))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('');
}

// Secure Wrapper for sending signed requests to Google Apps Script
async function sendGasRequest(payload) {
  if (!state.config.gasUrl) {
    console.warn("Google Apps Script Web App URL is not configured.");
    return null;
  }
  try {
    const timestamp = Date.now().toString();
    const nonce = generateUUID();
    payload.timestamp = timestamp;
    payload.nonce = nonce;
    payload.clientFingerprint = getClientFingerprint();

    if (supabaseClient && !payload.adminToken) {
      try {
        const { data: { session } } = await supabaseClient.auth.getSession();
        if (session && session.access_token && session.user && session.user.email === 'admin@grandslam.com') {
          payload.adminToken = session.access_token;
        }
      } catch (authErr) {}
    }

    // Sort properties to ensure deterministic JSON representation
    const sortedPayload = sortObjectKeys(payload);
    const unsignedRaw = JSON.stringify(sortedPayload);
    
    let signature = "";
    const effectiveSecret = state.config.webhookSecret || "GrandSlam@2026!SecureKey";
    if (effectiveSecret) {
      signature = await generateHMACSignature(unsignedRaw, effectiveSecret);
    }
    
    payload.signature = signature;
    
    const response = await fetch(state.config.gasUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(payload)
    });
    
    const textRes = await response.text();
    try {
      return JSON.parse(textRes);
    } catch(jsonErr) {
      console.error("GAS response is not valid JSON:", textRes);
      if (textRes.indexOf("Google Accounts") !== -1 || textRes.indexOf("accounts.google.com") !== -1 || textRes.indexOf("Service Login") !== -1) {
        throw new Error("Google Apps Script Access Error: 'Who has access' must be set to 'Anyone' in GAS deployment settings.");
      }
      throw new Error("GAS returned non-JSON response: " + textRes.substring(0, 100));
    }
  } catch (err) {
    console.error("GAS request failed:", err);
    throw err;
  }
}

// Helper: Get Gregorian Year (Avoids Thai/Buddhist calendar issue in iOS/Safari/Intl)
function getGregorianYear(date) {
  if (!date) return new Date().getFullYear();
  const d = (date instanceof Date && !isNaN(date)) ? date : new Date(date);
  if (isNaN(d)) return new Date().getFullYear();
  let y = d.getFullYear();
  return y > 2400 ? y - 543 : y;
}

// Helper: Get Year-Month String (e.g., "2026-05")
function getYearMonthString(date) {
  const y = getGregorianYear(date);
  const m = String(date.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

// Helper: Format Date to YYYY-MM-DD
function formatDateString(d) {
  const y = getGregorianYear(d);
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

// Helper: Check if month or date is locked for booking
function isMonthLocked(date) {
  const today = new Date();
  today.setHours(0, 0, 0, 0); // normalize today to midnight

  const targetDate = new Date(date);
  targetDate.setHours(0, 0, 0, 0);

  // Past dates or today are never locked
  if (targetDate <= today) {
    return false;
  }

  // Check Sunday advance booking options (Cutoff at Sunday 09:00 AM)
  if (state.config.advanceBookingMonths === "14_days_sunday" || state.config.advanceBookingMonths === "21_days_sunday") {
    const now = new Date();
    // If it's Sunday before 09:00 AM, the 09:00 AM cutoff has not passed yet, so treat recent Sunday as 7 days ago
    let daysBack = now.getDay();
    if (now.getDay() === 0 && now.getHours() < 9) {
      daysBack = 7;
    }
    const recentSunday = new Date(now);
    recentSunday.setDate(now.getDate() - daysBack);
    recentSunday.setHours(0, 0, 0, 0);

    const advanceDays = (state.config.advanceBookingMonths === "14_days_sunday") ? 14 : 21;

    // Max bookable date is advanceDays from that Sunday
    const maxDate = new Date(recentSunday);
    maxDate.setDate(recentSunday.getDate() + advanceDays);
    maxDate.setHours(23, 59, 59, 999);

    return targetDate > maxDate;
  }

  const monthsDiff = (getGregorianYear(targetDate) - getGregorianYear(today)) * 12 + (targetDate.getMonth() - today.getMonth());
  
  let maxAdvance = 0; // Default fallback if no setting configured
  if (state.config.advanceBookingMonths !== undefined && state.config.advanceBookingMonths !== null) {
    if (state.config.advanceBookingMonths === "99" || state.config.advanceBookingMonths === 99) {
      maxAdvance = 999;
    } else {
      const parsed = parseInt(state.config.advanceBookingMonths, 10);
      if (!isNaN(parsed)) {
        maxAdvance = parsed;
      }
    }
  }
  
  // Current month and past months are always unlocked
  if (monthsDiff <= 0) {
    return false;
  }
  
  return monthsDiff > maxAdvance;
}

// Helper: Generate Running Number (YYYYMMxxx)
function getRunningNumber(type) {
  // ใช้วันที่ที่ลูกค้าเลือกจอง (Booking Date) เป็นตัวกำหนดเดือน
  const targetDate = state.selectedDate || new Date();
  const yyyy = getGregorianYear(targetDate);
  const mm = String(targetDate.getMonth() + 1).padStart(2, '0');
  const prefix = `${yyyy}${mm}`;
  
  const monthStr = `${yyyy}-${mm}`;
  
  // ค้นหาค่าหมายเลขรันนิ่งที่สูงที่สุดสำหรับเดือนนี้
  let maxNumber = 0;
  state.bookings.forEach(b => {
    if (b.date.startsWith(monthStr)) {
      const numPart = type === 'receipt' ? b.receiptNo : b.invoiceNo;
      if (numPart) {
        const cleanNum = numPart.replace('R.', '').replace('INV.', '');
        if (cleanNum.startsWith(prefix)) {
          const numStr = cleanNum.substring(prefix.length);
          const numVal = parseInt(numStr, 10);
          if (!isNaN(numVal) && numVal > maxNumber) {
            maxNumber = numVal;
          }
        }
      }
    }
  });
  
  const nextNumber = maxNumber + 1;
  const countStr = String(nextNumber).padStart(3, '0');
  return `${prefix}${countStr}`;
}

// Helper: Calculate price for a single slot string (e.g. "08:00 - 09:00" -> 250)
function getSlotPrice(slotString) {
  const startHourStr = slotString.split(' - ')[0]; // e.g. "08:00"
  const startHour = parseInt(startHourStr.split(':')[0], 10); // e.g. 8

  if (startHour >= 8 && startHour < 16) {
    return state.config.rateDay;
  } else {
    return state.config.rateNight;
  }
}

/**
 * Computes effective court rental revenue from actual played slot unless booking has a promotion price.
 * Standard-rate bookings (rateDay/rateNight) reflect actual time_slot used, even after cross-tier reschedules.
 */
function getEffectivePlayedFee(booking) {
  if (!booking) return 0;
  const rawFee = parseFloat(booking.fee);
  const rateDay = parseFloat(state.config.rateDay) || 250;
  const rateNight = parseFloat(state.config.rateNight) || 350;
  const notes = String(booking.adminNotes || booking.admin_notes || '').toLowerCase();
  const isPromoNote = notes.includes('โปร') || notes.includes('ครึ่งราคา') || notes.includes('promo');

  if (!isNaN(rawFee) && ((isPromoNote && rawFee >= 0) || (rawFee > 0 && rawFee !== rateDay && rawFee !== rateNight))) {
    return rawFee;
  }
  const slotStr = booking.slot || booking.time_slot || '';
  return slotStr ? getSlotPrice(slotStr) : (!isNaN(rawFee) ? rawFee : 0);
}

// Helper: Calculate total fee for current selections
function calculateTotalFee() {
  let total = 0;
  state.selectedSlots.forEach(slot => {
    total += getSlotPrice(slot);
  });
  return total;
}

// Helper: Dynamically get current coach selection status directly from DOM radio or state fallback
function getRequireCoach() {
  const yesRadio = document.getElementById('coachYesRadio');
  if (yesRadio) {
    state.requireCoach = yesRadio.checked;
    return yesRadio.checked;
  }
  return !!state.requireCoach;
}

// ----------------------------------------------------
// Security Helper: HTML Escape (ป้องกัน XSS)
// ----------------------------------------------------
// ใช้ครอบข้อมูลที่มาจาก user/database ก่อนแทรกลง innerHTML ทุกครั้ง
function escapeHTML(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ----------------------------------------------------
// UI Notification Toast System
// ----------------------------------------------------
function showToast(message, type = 'info', title = null) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  if (!title) {
    title = type === 'success' ? translations[state.language].toastSuccessTitle : 
            type === 'error' ? translations[state.language].toastErrorTitle : '';
  }

  const iconClass = type === 'success' ? 'fa-circle-check text-green' : 
                     type === 'error' ? 'fa-triangle-exclamation text-red' : 'fa-circle-info text-blue';

  toast.innerHTML = `
    <i class="fa-solid ${iconClass}"></i>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      <div class="toast-message">${message}</div>
    </div>
    <button class="toast-close"><i class="fa-solid fa-xmark"></i></button>
  `;

  container.appendChild(toast);

  // Close event listener
  toast.querySelector('.toast-close').addEventListener('click', () => {
    toast.remove();
  });

  // Auto remove toast
  setTimeout(() => {
    toast.style.animation = 'fadeIn 0.3s ease reverse forwards';
    setTimeout(() => { toast.remove(); }, 300);
  }, 4000);
}

// ----------------------------------------------------
// Local Storage Persistence & Mock Data Preloading
// ----------------------------------------------------
function loadStateFromStorage() {
  const localTransactions = localStorage.getItem('tennis_transactions');
  const localConfig = localStorage.getItem('tennis_config');
  const localLang = localStorage.getItem('tennis_lang');

  try {
    if (localConfig) {
      const parsedConfig = JSON.parse(localConfig);
      state.config = { ...state.config, ...parsedConfig };
    }
    // Always enforce fallback defaults if empty or undefined
    if (!state.config.supabaseUrl) state.config.supabaseUrl = "https://eqwmodrhorcbwsshbepg.supabase.co";
    if (!state.config.supabaseKey) state.config.supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVxd21vZHJob3JjYndzc2hiZXBnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIyODUzOTQsImV4cCI6MjA5Nzg2MTM5NH0.KuvE9-4x9hHpp7D-uEyXriSC24Knzb9E9ls4K884pDY";
    if (!state.config.liffId) state.config.liffId = "2010398825-4Z3Ff2Gf";
    if (!state.config.gasUrl) state.config.gasUrl = "https://script.google.com/macros/s/AKfycbz8OefERQJ5pIBVLz7BF7gPbOtsBIs-gQx1dpvJlLk4trnlvQ0RAAIs7pxsXWMOCJ_Udw/exec";
    state.config.webhookSecret = "GrandSlam@2026!SecureKey";
  } catch (err) {
    console.error("Failed to parse localConfig from localStorage:", err);
  }

  if (localLang) state.language = localLang;

  // Set Language select
  const langSelect = document.getElementById('langSwitch');
  if (langSelect) langSelect.value = state.language;

  // Bookings state initialized empty. Supabase is the source of truth.
  state.bookings = [];

  // Initialize Supabase Client
  initSupabaseClient();

  if (supabaseClient) {
    // Do NOT fetch transactions on page load for general users (causes RLS error).
    // Transactions will be fetched upon successful Admin authentication.
    state.transactions = [];
  } else {
    // No Supabase URL configured yet → use mock data or local storage
    try {
      if (localTransactions) {
        state.transactions = JSON.parse(localTransactions);
      } else {
        if (!localConfig) {
          preloadMockData();
        } else {
          state.transactions = [];
        }
      }
    } catch (err) {
      console.error("Failed to parse localTransactions from localStorage:", err);
      state.transactions = [];
    }
  }
}

function saveStateToStorage() {
  try {
    // We no longer save bookings to localStorage to prevent out-of-sync double-booking bugs
    if (!supabaseClient) {
      localStorage.setItem('tennis_transactions', JSON.stringify(state.transactions));
    } else {
      localStorage.removeItem('tennis_transactions'); // Clean up transactions cache if Supabase is active
    }
    
    // If Supabase is active, Supabase is the single source of truth for adminNotepad & bookingNotice
    const configToSave = { ...state.config };
    if (supabaseClient) {
      delete configToSave.adminNotepad;
      delete configToSave.bookingNotice;
    }
    
    localStorage.setItem('tennis_config', JSON.stringify(configToSave));
    localStorage.setItem('tennis_lang', state.language);
  } catch (error) {
    console.warn("Storage warning: Could not save to localStorage (Quota exceeded?). Data might not persist across reloads.", error);
  }
}

function preloadMockData() {
  const bookings = [];
  const transactions = [];
  const today = new Date();
  
  // Format Date Helper
  const formatDateString = (d) => {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  };

  const makeId = () => Math.random().toString(36).substr(2, 9);

  // Define some customer names
  const names = ['สมศักดิ์ ปัญญาดี', 'วิภา นามสกุลดี', 'David Beckham', 'กิตติพงศ์ ทองแท้', 'พิมลวรรณ สุขใจ', 'นงนุช โชคดี', 'Thomas Muller'];
  const phones = ['081-555-1234', '089-777-4321', '062-888-9999', '095-222-3333', '086-444-5555', '083-999-8888', '084-222-1111'];
  const emails = ['somsak@gmail.com', 'wipa@hotmail.com', 'david@beckham.com', 'kitti@gmail.com', 'pim@gmail.com', 'nongnuch@outlook.com', 'thomas@muller.de'];

  // Add 12 Bookings scattered over the last 15 days, today, and the next 5 days
  for (let i = -15; i <= 5; i++) {
    if (i % 2 === 0 || i === 0) {
      const bookDate = new Date(today);
      bookDate.setDate(today.getDate() + i);
      const dateStr = formatDateString(bookDate);
      
      const slotHour = 8 + Math.abs(i) % 15; // slots 08:00 - 23:00
      const startStr = String(slotHour).padStart(2, '0') + ":00";
      const endStr = String(slotHour + 1).padStart(2, '0') + ":00";
      const slot = `${startStr} - ${endStr}`;
      
      const reqCoach = i % 3 === 0;
      const slotPrice = slotHour < 16 ? state.config.rateDay : state.config.rateNight;
      const clientIndex = Math.abs(i) % names.length;
      
      const bookingId = makeId();
      bookings.push({
        id: bookingId,
        date: dateStr,
        slot: slot,
        name: names[clientIndex],
        phone: phones[clientIndex],
        email: emails[clientIndex], // email added to mock data
        court: "Main Court",
        requireCoach: reqCoach,
        fee: slotPrice
      });

      // Create transaction for this booking
      transactions.push({
        id: 'tx_b_' + bookingId,
        date: dateStr,
        type: 'income',
        category: 'Court Rental',
        amount: slotPrice,
        description: `ค่าเช่าสนาม: คุณ ${names[clientIndex]} (${slot})`
      });
    }
  }

  // Add manual expenses & incomes
  const mockExpenses = [
    { cat: 'Utilities (Electricity/Water)', amount: 4800, desc: 'ค่าไฟฟ้าประจำเดือน พฤษภาคม 2026', daysAgo: 10 },
    { cat: 'Maintenance', amount: 3500, desc: 'ค่าปรับปรุงขึงตาข่ายสนามและล้างทำความสะอาดสนาม', daysAgo: 15 },
    { cat: 'Staff Salaries', amount: 12000, desc: 'เงินเดือนพนักงานดูแลสนามประจำเดือน', daysAgo: 1 },
    { cat: 'Coach Payout', amount: 3600, desc: 'ส่วนแบ่งรายได้ให้โค้ช สมชาย และ พิม', daysAgo: 3 },
    { cat: 'Equipment Purchase', amount: 2500, desc: 'ซื้อลูกเทนนิสใหม่ 10 กล่อง สำหรับฝึกซ้อม', daysAgo: 8 },
    { cat: 'Other Expense', amount: 800, desc: 'ค่ากวาดใบไม้และทำความสะอาดที่จอดรถ', daysAgo: 12 }
  ];

  const mockOtherIncomes = [
    { cat: 'Equipment Shop', amount: 1500, desc: 'ขายไม้เทนนิสและอุปกรณ์เอ็นเทนนิส', daysAgo: 5 },
    { cat: 'Cafe / Snacks', amount: 1200, desc: 'ขายเครื่องดื่มเกลือแร่และน้ำดื่มให้ลูกค้าประจำสัปดาห์', daysAgo: 2 },
    { cat: 'Other Income', amount: 600, desc: 'ค่าที่จอดรถกิจกรรมพิเศษรายวัน', daysAgo: 14 }
  ];

  mockExpenses.forEach(exp => {
    const txDate = new Date(today);
    txDate.setDate(today.getDate() - exp.daysAgo);
    transactions.push({
      id: makeId(),
      date: formatDateString(txDate),
      type: 'expense',
      category: exp.cat,
      amount: exp.amount,
      description: exp.desc
    });
  });

  mockOtherIncomes.forEach(inc => {
    const txDate = new Date(today);
    txDate.setDate(today.getDate() - inc.daysAgo);
    transactions.push({
      id: makeId(),
      date: formatDateString(txDate),
      type: 'income',
      category: inc.cat,
      amount: inc.amount,
      description: inc.desc
    });
  });

  state.bookings = bookings;
  state.transactions = transactions;
  saveStateToStorage();
}

// ----------------------------------------------------
// supabaseClient Database & Storage API Integration
// ----------------------------------------------------
// Initialize Supabase Client
let supabaseClient = null;
function initSupabaseClient() {
  try {
    if (state.config.supabaseUrl && state.config.supabaseKey) {
      if (window.supabase) {
        supabaseClient = window.supabase.createClient(state.config.supabaseUrl, state.config.supabaseKey, {
          global: {
            headers: {
              'Cache-Control': 'no-cache, no-store, must-revalidate',
              'Pragma': 'no-cache',
              'Expires': '0'
            }
          }
        });
      } else {
        console.error("Supabase SDK is not loaded from CDN.");
      }
    }
  } catch (err) {
    console.error("Failed to initialize Supabase client:", err);
    supabaseClient = null;
  }
}

// ----------------------------------------------------
// Atomic Multi-Slot Booking Confirmation via Supabase RPC
// ----------------------------------------------------
async function confirmBatchBookingsInSupabase({
  dateStr,
  slotsBooked,
  name,
  phone,
  email,
  lineIdInput,
  lineUserId,
  slipUrl,
  invoiceNumber,
  receiptNumber,
  isCoachRequired,
  activeHoldId,
  customerNotes,
  court = "Main Court"
}) {
  if (!supabaseClient) {
    return { status: "local" };
  }

  const slotFees = slotsBooked.map(slot => getSlotPrice(slot));

  try {
    const { data, error } = await supabaseClient.rpc('confirm_booking_batch', {
      p_booking_date: dateStr,
      p_slots: slotsBooked,
      p_court: court,
      p_customer_name: name,
      p_phone: phone,
      p_email: email || '',
      p_line_id_input: lineIdInput || '',
      p_line_user_id: lineUserId || '',
      p_slip_url: slipUrl || null,
      p_invoice_no: invoiceNumber,
      p_receipt_no: receiptNumber,
      p_require_coach: isCoachRequired,
      p_slot_fees: slotFees,
      p_hold_id: activeHoldId || null,
      p_customer_notes: customerNotes || '',
      p_admin_notes: ''
    });

    if (error) {
      console.error("Supabase RPC confirm_booking_batch error:", error);
      // Fallback สำหรับกรณีที่ยังไม่ได้รัน SQL Migration ใน Supabase
      if (error.code === 'PGRST202' || (error.message && error.message.includes('confirm_booking_batch'))) {
        console.warn("RPC function confirm_booking_batch not found in Supabase. Running sequential fallback...");
        return await fallbackSequentialSync({
          dateStr, slotsBooked, name, phone, email, lineIdInput, lineUserId,
          slipUrl, invoiceNumber, receiptNumber, isCoachRequired, activeHoldId, customerNotes, court
        });
      }
      return { status: "error", message: error.message || error.toString() };
    }

    if (data && data.success === true) {
      return { status: "success", bookingIds: data.booking_ids || [] };
    } else if (data && data.error === 'COLLISION') {
      return { status: "collision", conflictSlots: data.conflict_slots || [] };
    } else {
      return { status: "error", message: data ? (data.message || data.error) : "Unknown booking error" };
    }
  } catch (err) {
    console.error("Exception in confirmBatchBookingsInSupabase:", err);
    return { status: "error", message: err.message || err.toString() };
  }
}

// Fallback sequential sync if RPC function is not yet created on DB
async function fallbackSequentialSync({
  dateStr, slotsBooked, name, phone, email, lineIdInput, lineUserId,
  slipUrl, invoiceNumber, receiptNumber, isCoachRequired, activeHoldId, customerNotes, court
}) {
  for (const slot of slotsBooked) {
    const bookingId = generateUUID();
    const slotPrice = getSlotPrice(slot);
    const newBooking = {
      id: bookingId,
      date: dateStr,
      slot: slot,
      name: name,
      phone: phone,
      email: email,
      lineIdInput: lineIdInput,
      lineUserId: lineUserId,
      slipUrl: slipUrl,
      court: court,
      requireCoach: isCoachRequired,
      fee: slotPrice,
      invoiceNo: invoiceNumber,
      receiptNo: receiptNumber,
      customerNotes: customerNotes || '',
      adminNotes: ''
    };
    const res = await syncBookingWithSupabase(newBooking, activeHoldId);
    if (res && res.status === "collision") {
      return { status: "collision", conflictSlots: [slot] };
    } else if (res && res.status !== "success" && res.status !== "local") {
      return { status: "error", message: res.message || "Sequential booking failed" };
    }
  }
  return { status: "success" };
}

async function syncBookingWithSupabase(booking, activeHoldId = null) {
  if (!supabaseClient) {
    return { status: "local" };
  }

  try {
    // If there is an active hold for this slot in Supabase, update the existing hold row directly to 'confirmed'
    if (activeHoldId) {
      const { data: updateData, error: updateError } = await supabaseClient
        .from('bookings')
        .update({
          customer_name: booking.name,
          phone: booking.phone,
          email: booking.email,
          line_id_input: booking.lineIdInput,
          line_user_id: booking.lineUserId,
          slip_url: booking.slipUrl || null,
          invoice_no: booking.invoiceNo,
          receipt_no: booking.receiptNo,
          court: booking.court,
          require_coach: booking.requireCoach,
          fee: booking.fee,
          status: 'confirmed',
          customer_notes: booking.customerNotes || '',
          admin_notes: booking.adminNotes || ''
        })
        .eq('booking_date', booking.date)
        .eq('time_slot', booking.slot)
        .like('admin_notes', `%${activeHoldId}%`)
        .select();

      if (!updateError && updateData && updateData.length > 0) {
        return { status: "success", data: updateData[0] };
      }
    }

    // Fallback: Delete any leftover pending_hold rows for the same slot first to prevent 23505 constraint collision
    await supabaseClient
      .from('bookings')
      .delete()
      .eq('booking_date', booking.date)
      .eq('time_slot', booking.slot)
      .eq('status', 'pending_hold');

    // Insert a new confirmed row
    const { data, error } = await supabaseClient
      .from('bookings')
      .insert([{
        booking_date: booking.date,
        time_slot: booking.slot,
        customer_name: booking.name,
        phone: booking.phone,
        email: booking.email,
        line_id_input: booking.lineIdInput,
        line_user_id: booking.lineUserId,
        slip_url: booking.slipUrl || null,
        invoice_no: booking.invoiceNo,
        receipt_no: booking.receiptNo,
        court: booking.court,
        require_coach: booking.requireCoach,
        fee: booking.fee,
        status: 'confirmed',
        customer_notes: booking.customerNotes || '',
        admin_notes: booking.adminNotes || ''
      }])
      .select();

    if (error) {
      if (error.code === '23505') {
        return { status: "collision" };
      }
      throw error;
    }

    return { status: "success", data: data[0] };
  } catch (error) {
    console.error("Supabase Sync Error: ", error);
    return { status: "error", message: error.message || error.toString() };
  }
}

async function updateBookingNoteInSupabase(bookingId, adminNotes) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (booking) {
    booking.adminNotes = adminNotes;
    saveStateToStorage();
  }
  if (!supabaseClient) return;
  try {
    await supabaseClient
      .from('bookings')
      .update({ admin_notes: adminNotes })
      .eq('id', bookingId);
  } catch (err) {
    console.error("Failed to update admin_notes in Supabase:", err);
  }
}

async function updateCustomerNoteInSupabase(bookingId, customerNotes) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (booking) {
    booking.customerNotes = customerNotes;
    saveStateToStorage();

    if (state.config.gasUrl) {
      sendGasRequest({
        action: "updateNotes",
        id: bookingId,
        name: booking.name,
        phone: booking.phone,
        date: booking.date,
        slot: booking.slot,
        receiptNo: booking.receiptNo,
        requireCoach: booking.requireCoach,
        customerNotes: customerNotes,
        adminNotes: booking.adminNotes || "",
        calendarEventId: booking.calendarEventId || ""
      }).catch(err => console.error("GAS customer notes update trigger failed:", err));
    }
  }
  if (!supabaseClient) return;
  try {
    await supabaseClient
      .from('bookings')
      .update({ customer_notes: customerNotes })
      .eq('id', bookingId);
  } catch (err) {
    console.error("Failed to update customer_notes in Supabase:", err);
  }
}

function isSameDate(d1, d2) {
  if (!d1 || !d2) return false;
  const normalizeDate = (d) => {
    if (d instanceof Date) {
      return `${getGregorianYear(d)}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }
    const str = String(d).split('T')[0].trim();
    const parts = str.split('-');
    if (parts.length === 3) {
      let y = parseInt(parts[0], 10);
      if (!isNaN(y) && y > 2400) y -= 543;
      return `${y}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`;
    }
    return str;
  };
  return normalizeDate(d1) === normalizeDate(d2);
}

function isSameSlot(s1, s2) {
  if (!s1 || !s2) return false;
  const normalizeSlot = (s) => String(s).replace(/\./g, ':').replace(/\s*-\s*/g, ' - ').trim();
  return normalizeSlot(s1) === normalizeSlot(s2);
}

const SYSTEM_ROW_IDS = [
  '00000000-0000-0000-0000-000000000001',
  '00000000-0000-0000-0000-000000000002',
  '00000000-0000-0000-0000-000000000003'
];
const PUBLIC_SLOT_COLUMNS = 'id,booking_date,time_slot,status,admin_notes';
const ADMIN_BOOKING_COLUMNS = 'id,booking_date,time_slot,customer_name,phone,email,line_id_input,line_user_id,slip_url,invoice_no,receipt_no,court,require_coach,fee,customer_notes,admin_notes,status,calendar_event_id';

function isSystemConfigRow(b) {
  return (
    b.id === SYSTEM_ROW_IDS[0] ||
    b.id === SYSTEM_ROW_IDS[1] ||
    b.id === SYSTEM_ROW_IDS[2] ||
    b.slot === 'config' || b.slot === 'notepad' || b.slot === 'booking_notice' ||
    b.time_slot === 'config' || b.time_slot === 'notepad' || b.time_slot === 'booking_notice' ||
    (b.date && String(b.date).startsWith('1970-01-01')) ||
    (b.booking_date && String(b.booking_date).startsWith('1970-01-01'))
  );
}

function mapSupabaseBookingRow(b) {
  const notes = b.admin_notes || "";
  const isPendingHold = (b.status === 'pending_hold');
  let expTime = null;
  let hId = null;
  let holdInvoiceNo = "";
  if (isPendingHold && notes.includes('[pending_hold:')) {
    const match = notes.match(/\[pending_hold:(\d+):([^:\]]+)(?::([^\]]+))?\]/);
    if (match) {
      expTime = parseInt(match[1], 10);
      hId = match[2];
      holdInvoiceNo = match[3] || "";
    }
  }
  let rawDate = b.booking_date;
  let normalizedDate = rawDate;
  if (rawDate) {
    if (rawDate instanceof Date) {
      normalizedDate = formatDateString(rawDate);
    } else if (typeof rawDate === 'string') {
      normalizedDate = rawDate.split('T')[0].trim();
    }
  }
  const parsedFee = parseFloat(b.fee);
  return {
    id: b.id,
    date: normalizedDate,
    slot: b.time_slot,
    name: isPendingHold ? "ลูกค้ากำลังโอนเงิน" : (b.customer_name || ""),
    phone: isPendingHold ? "-" : (b.phone || ""),
    email: b.email || "",
    lineIdInput: b.line_id_input || "",
    lineUserId: b.line_user_id || "",
    slipUrl: b.slip_url || null,
    invoiceNo: b.invoice_no || "",
    receiptNo: b.receipt_no || "",
    court: b.court || "Main Court",
    requireCoach: !!b.require_coach,
    fee: (!isNaN(parsedFee) && parsedFee > 0) ? parsedFee : getSlotPrice(b.time_slot || ''),
    customerNotes: b.customer_notes || "",
    adminNotes: notes,
    status: isPendingHold ? "pending_hold" : (b.status || "confirmed"),
    holdId: hId,
    holdExpiresAt: expTime,
    isRainout: notes.includes('[ฝนตก]'),
    isSuspended: notes.includes('[งดให้บริการ]'),
    calendarEventId: b.calendar_event_id || ""
  };
}

function isBookingExcludedFromRevenue(b) {
  const notes = (b && b.adminNotes) ? b.adminNotes : '';
  return !!(
    (b && (b.isRainout || b.isSuspended)) ||
    notes.includes('[ฝนตก]') ||
    notes.includes('[🌧️]') ||
    notes.includes('[งดให้บริการ]')
  );
}

function applySystemConfigRows(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return;

  const configRow = rows.find(b => b.id === SYSTEM_ROW_IDS[0] || b.slot === 'config' || b.time_slot === 'config');
  const configVal = configRow ? (configRow.name !== undefined ? configRow.name : configRow.customer_name) : null;
  if (configVal) {
    state.config.advanceBookingMonths = (configVal === '14_days_sunday' || configVal === '21_days_sunday') ? configVal : parseInt(configVal);
    const advanceSelect = document.getElementById('advanceBookingMonths');
    if (advanceSelect) {
      advanceSelect.value = state.config.advanceBookingMonths;
    }
  }

  const notepadRow = rows.find(b => b.id === SYSTEM_ROW_IDS[1] || b.slot === 'notepad' || b.time_slot === 'notepad');
  const notepadVal = notepadRow ? (notepadRow.name !== undefined ? notepadRow.name : notepadRow.customer_name) : undefined;
  if (notepadVal !== undefined && notepadVal !== null) {
    state.config.adminNotepad = notepadVal || "";
    const notepadText = document.getElementById('adminNotepadText');
    if (notepadText && !notepadText.matches(':focus')) {
      notepadText.value = state.config.adminNotepad;
    }
  }

  const noticeRow = rows.find(b => b.id === SYSTEM_ROW_IDS[2] || b.slot === 'booking_notice' || b.time_slot === 'booking_notice');
  const noticeVal = noticeRow ? (noticeRow.name !== undefined ? noticeRow.name : noticeRow.customer_name) : undefined;
  if (noticeVal !== undefined && noticeVal !== null) {
    state.config.bookingNotice = noticeVal || "";
    const noticeText = document.getElementById('customerNoticeText');
    if (noticeText && !noticeText.matches(':focus')) {
      noticeText.value = state.config.bookingNotice;
    }
  }
}

async function fetchBookingsFromSupabase(silent = false, options = {}) {
  if (!supabaseClient) return;
  if (state.isFetchingBookings) return;

  state.isFetchingBookings = true;

  try {
    const useFullAdmin = Boolean(state.isAdminLoggedIn || options.forceFull);
    const dateOnly = options.dateOnly ? String(options.dateOnly).split('T')[0].trim() : null;
    const cols = (useFullAdmin || options.fullCols) ? ADMIN_BOOKING_COLUMNS : PUBLIC_SLOT_COLUMNS;
    const nowTs = Date.now();

    let allData = [];
    if (dateOnly) {
      // Single-date lightweight fetch (~1.8 KB instead of 1.4 MB)
      const { data: dateRows, error: dateErr } = await supabaseClient
        .from('bookings')
        .select(cols)
        .eq('booking_date', dateOnly)
        .or('status.is.null,status.neq.cancelled');
      if (dateErr) throw dateErr;
      allData = dateRows || [];
    } else if (!useFullAdmin) {
      // Customer public mode: only fetch from yesterday forward + system config rows (~22 KB instead of 1.4 MB)
      const cutoff = new Date();
      cutoff.setDate(cutoff.getDate() - 1);
      const cutoffStr = formatDateString(cutoff);

      let page = 0;
      const pageSize = 1000;
      let hasMore = true;
      while (hasMore) {
        const from = page * pageSize;
        const to = from + pageSize - 1;
        const { data: pageData, error } = await supabaseClient
          .from('bookings')
          .select(cols)
          .gte('booking_date', cutoffStr)
          .or('status.is.null,status.neq.cancelled')
          .order('id', { ascending: true })
          .range(from, to);

        if (error) throw error;
        if (pageData && pageData.length > 0) {
          allData = allData.concat(pageData);
          if (pageData.length < pageSize) hasMore = false;
          else page++;
        } else {
          hasMore = false;
        }
      }

      if (options.includeConfig !== false) {
        const { data: sysRows, error: sysErr } = await supabaseClient
          .from('bookings')
          .select('id,booking_date,time_slot,customer_name')
          .in('id', SYSTEM_ROW_IDS);
        if (!sysErr && sysRows) {
          applySystemConfigRows(sysRows);
        }
      }
    } else {
      // Admin full mode: fetch all non-cancelled bookings using explicit columns
      let page = 0;
      const pageSize = 1000;
      let hasMore = true;
      while (hasMore) {
        const from = page * pageSize;
        const to = from + pageSize - 1;
        const { data: pageData, error } = await supabaseClient
          .from('bookings')
          .select(cols)
          .or('status.is.null,status.neq.cancelled')
          .order('id', { ascending: true })
          .range(from, to);

        if (error) throw error;
        if (pageData && pageData.length > 0) {
          allData = allData.concat(pageData);
          if (pageData.length < pageSize) hasMore = false;
          else page++;
        } else {
          hasMore = false;
        }
      }
    }

    const activeData = (allData || []).filter(b => b.status !== 'cancelled');
    let dbBookings = activeData.map(b => mapSupabaseBookingRow(b));

    // Background purge: Delete expired pending_hold rows from Supabase DB automatically
    const expiredHoldIds = dbBookings
      .filter(b => b.status === 'pending_hold' && b.holdExpiresAt && nowTs >= b.holdExpiresAt)
      .map(b => b.id);

    if (expiredHoldIds.length > 0 && supabaseClient) {
      supabaseClient.from('bookings').delete().in('id', expiredHoldIds).then(({ error }) => {
        if (error) console.warn("Background purge of expired holds failed:", error);
      });
    }

    dbBookings = dbBookings.filter(b => {
      if (b.status === 'pending_hold' && b.holdExpiresAt && nowTs >= b.holdExpiresAt) {
        return false;
      }
      return true;
    });

    if (useFullAdmin && !dateOnly) {
      applySystemConfigRows(dbBookings);
    }

    const cleanRows = dbBookings.filter(b => !isSystemConfigRow(b));

    if (dateOnly) {
      // Merge single-date refresh cleanly into existing state.bookings
      const otherDates = state.bookings.filter(b => !isSameDate(b.date, dateOnly));
      state.bookings = [...otherDates, ...cleanRows];
    } else {
      state.bookings = cleanRows;
    }

    saveStateToStorage();

    // Trigger automatic UI refresh whenever latest bookings arrive from Supabase
    try {
      renderTimeSlotsUI();
      if (document.getElementById('availability') && document.getElementById('availability').classList.contains('active')) {
        renderAvailabilityGrid();
      }
    } catch (uiErr) {
      console.warn("UI refresh warning inside fetchBookingsFromSupabase:", uiErr);
    }
  } catch (error) {
    console.error("Failed to fetch bookings from Supabase:", error);
    if (!silent) {
      const errMsg = (error && error.message) ? error.message : String(error);
      showToast("ไม่สามารถดึงข้อมูลการจองล่าสุดจากเซิร์ฟเวอร์ได้ (" + errMsg + ")", "error");
    }
  } finally {
    state.isFetchingBookings = false;
  }
}

// Helper: Securely save system configuration rows (config, notepad, booking_notice) to Supabase
async function saveSystemConfigToSupabase(id, slot, value) {
  if (!supabaseClient) return false;
  
  const payload = {
    id: id,
    booking_date: '1970-01-01',
    time_slot: slot,
    customer_name: String(value),
    phone: '0000000000',
    email: 'config@system.local',
    court: 'Main Court',
    invoice_no: 'INV.197001000',
    receipt_no: 'R.197001000',
    line_id_input: '',
    line_user_id: '',
    require_coach: false,
    fee: 0,
    status: 'confirmed'
  };

  try {
    // 1. Attempt update first
    const { data: updatedData, error: updateError } = await supabaseClient
      .from('bookings')
      .update({ customer_name: String(value) })
      .eq('id', id)
      .select();

    if (!updateError && updatedData && updatedData.length > 0) {
      return true;
    }

    // 2. If row does not exist yet, attempt insert
    const { error: insertError } = await supabaseClient
      .from('bookings')
      .insert([payload]);

    if (!insertError) return true;

    // 3. Fallback to upsert
    const { error: upsertError } = await supabaseClient
      .from('bookings')
      .upsert([payload], { onConflict: 'id' });

    if (upsertError) {
      console.warn(`Supabase system config upsert warning (${slot}):`, upsertError.message || upsertError);
      return false;
    }

    return true;
  } catch (err) {
    console.warn(`System config sync warning (${slot}):`, err);
    return false;
  }
}

async function addTransactionToSupabase(tx) {
  const txObj = {
    id: tx.id || generateUUID(),
    date: tx.date,
    type: tx.type,
    category: tx.category,
    amount: parseFloat(tx.amount) || 0,
    description: tx.description || '',
    bookingId: tx.bookingId || null
  };

  if (!supabaseClient) {
    state.transactions.push(txObj);
    saveStateToStorage();
    return txObj;
  }
  try {
    const { data, error } = await supabaseClient
      .from('transactions')
      .insert([{
        transaction_date: txObj.date,
        type: txObj.type,
        category: txObj.category,
        amount: txObj.amount,
        description: txObj.description,
        booking_id: txObj.bookingId
      }])
      .select();

    if (error) throw error;
    
    if (data && data[0]) {
      txObj.id = data[0].id;
      txObj.date = data[0].transaction_date;
    }
    state.transactions.push(txObj);
    saveStateToStorage();

    if (state.config.gasUrl) {
      sendGasRequest({
        action: "syncTransaction",
        transaction: txObj
      }).catch(err => console.warn("Background GAS transaction sync error:", err));
    }

    return txObj;
  } catch (error) {
    console.error("Failed to save transaction to Supabase:", error);
    // Push locally so transaction is never lost silently
    state.transactions.push(txObj);
    saveStateToStorage();
    showToast(state.language === 'th' ? "บันทึกในเครื่องเรียบร้อย (เซิร์ฟเวอร์ตอบกลับผิดพลาด)" : "Saved locally (Server error)", 'warning');
    return txObj;
  }
}

async function fetchTransactionsFromSupabase() {
  if (!supabaseClient) return;
  try {
    let allData = [];
    let page = 0;
    const pageSize = 1000;
    let hasMore = true;

    while (hasMore) {
      const from = page * pageSize;
      const to = from + pageSize - 1;
      const { data: pageData, error } = await supabaseClient
        .from('transactions')
        .select('id,transaction_date,type,category,amount,description,booking_id')
        .order('transaction_date', { ascending: false })
        .order('created_at', { ascending: false })
        .range(from, to);

      if (error) throw error;

      if (pageData && pageData.length > 0) {
        allData = allData.concat(pageData);
        if (pageData.length < pageSize) {
          hasMore = false;
        } else {
          page++;
        }
      } else {
        hasMore = false;
      }
    }

    const data = allData;

    const seenBookingIds = new Set();
    const seenTxKeys = new Set();
    const cleanTransactions = [];

    (data || []).forEach(tx => {
      const bId = tx.booking_id;
      const key = `${tx.transaction_date}_${tx.type}_${tx.category}_${tx.amount}_${tx.description}`;

      if (tx.type === 'income' && tx.category === 'Court Rental') {
        if (bId) {
          if (seenBookingIds.has(bId)) return; // Skip duplicate transaction for same booking
          seenBookingIds.add(bId);
        }
        if (seenTxKeys.has(key)) return; // Skip duplicate identical transaction
        seenTxKeys.add(key);
      }

      cleanTransactions.push({
        id: tx.id,
        date: tx.transaction_date,
        type: tx.type,
        category: tx.category,
        amount: parseFloat(tx.amount) || 0,
        description: tx.description || '',
        bookingId: tx.booking_id
      });
    });

    state.transactions = cleanTransactions;
    state.lastTxFetchTs = Date.now();
    saveStateToStorage();
  } catch (error) {
    console.error("Failed to fetch transactions from Supabase:", error);
  }
}

// ----------------------------------------------------
// Translation and Localization Rendering
// ----------------------------------------------------
function applyLanguage() {
  const currentDict = translations[state.language];

  // 1. Text translations for data-translate tags
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (currentDict[key]) {
      el.textContent = currentDict[key];
    }
  });

  // 2. Input placeholder translations
  document.querySelectorAll('[data-translate-placeholder]').forEach(el => {
    const key = el.getAttribute('data-translate-placeholder');
    if (currentDict[key]) {
      el.setAttribute('placeholder', currentDict[key]);
    }
  });

  updateCategoryDropdown();
  renderCalendar();
  renderTimeSlots();
  showSummaryPanel();
  
  if (state.lastSearchQuery) {
    performBookingSearch(state.lastSearchQuery, true);
  }
}

function updateCategoryDropdown() {
  const typeSelect = document.getElementById('txType');
  const catSelect = document.getElementById('txCategory');
  if (!typeSelect || !catSelect) return;

  const currentType = typeSelect.value;
  const currentDict = translations[state.language];

  let categories = [];
  if (currentType === 'income') {
    categories = [
      { value: 'Court Rental', label: currentDict.txtCourtRentalCat },
      { value: 'Venue Rental', label: currentDict.txtVenueRentalCat },
      { value: 'Coach Fee', label: currentDict.txtCoachFeeCat },
      { value: 'Equipment Shop', label: currentDict.txtEquipmentShopCat },
      { value: 'Cafe / Snacks', label: currentDict.txtCafeCat },
      { value: 'Other Income', label: currentDict.txtOtherIncomeCat }
    ];
  } else {
    categories = [
      { value: 'Venue Rental', label: currentDict.txtVenueRentalCat },
      { value: 'Utilities (Electricity/Water)', label: currentDict.txtUtilitiesCat },
      { value: 'Maintenance', label: currentDict.txtMaintenanceCat },
      { value: 'Staff Salaries', label: currentDict.txtSalariesCat },
      { value: 'Coach Payout', label: currentDict.txtCoachPayoutCat },
      { value: 'Equipment Purchase', label: currentDict.txtEquipmentPurchaseCat },
      { value: 'Other Expense', label: currentDict.txtOtherExpenseCat }
    ];
  }

  catSelect.innerHTML = categories.map(cat => `<option value="${cat.value}">${cat.label}</option>`).join('');
}

// ----------------------------------------------------
// UI Logic: Views and Navigation
// ----------------------------------------------------
function setupTabNavigation() {
  document.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      const tabId = btn.getAttribute('data-tab');

      if (tabId === 'admin' && !state.isAdminLoggedIn) {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.getElementById('navAdminBtn').classList.add('active');
        showView('admin-login-gate');
      } else {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        showView(tabId);
        if (tabId === 'admin') {
          renderAdminDashboard();
        } else if (tabId === 'availability') {
          renderAvailabilityGrid();
        }
      }
    });
  });
}

function showView(viewId) {
  document.querySelectorAll('.view').forEach(view => {
    view.classList.remove('active');
  });
  const viewEl = document.getElementById(viewId);
  if (viewEl) viewEl.classList.add('active');
}

// ----------------------------------------------------
// Customer UI: Calendar rendering
// ----------------------------------------------------
function renderCalendar() {
  const grid = document.getElementById('calendarGrid');
  const monthTitle = document.getElementById('currentMonthYear');
  if (!grid || !monthTitle) return;

  grid.innerHTML = '';

  const year = getGregorianYear(state.currentDate);
  const month = state.currentDate.getMonth();

  const monthName = state.currentDate.toLocaleString(state.language === 'th' ? 'th-TH' : 'en-US', { month: 'long' });
  const displayYear = state.language === 'th' ? year + 543 : year;
  monthTitle.textContent = `${monthName} ${displayYear}`;

  const daysOfWeek = state.language === 'th' ? 
    ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'] : 
    ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  daysOfWeek.forEach(day => {
    const el = document.createElement('div');
    el.className = 'weekday-header';
    el.textContent = day;
    grid.appendChild(el);
  });

  const firstDayIndex = new Date(year, month, 1).getDay();
  const lastDay = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDayIndex; i++) {
    const emptyCell = document.createElement('div');
    emptyCell.className = 'calendar-day empty';
    grid.appendChild(emptyCell);
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0); // normalize to midnight for date comparison
  
  for (let d = 1; d <= lastDay; d++) {
    const cellDate = new Date(year, month, d);
    const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    
    const dayCell = document.createElement('div');
    dayCell.className = 'calendar-day';
    
    const isPast = cellDate < today;
    const isLocked = isMonthLocked(cellDate);
    
    const selectedDateString = `${getGregorianYear(state.selectedDate)}-${String(state.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(state.selectedDate.getDate()).padStart(2, '0')}`;
    if (dateString === selectedDateString) {
      dayCell.classList.add('selected');
    }

    if (cellDate.toDateString() === new Date().toDateString()) {
      dayCell.classList.add('today');
    }
    
    if (isPast || isLocked) {
      dayCell.classList.add('disabled');
    }

    dayCell.innerHTML = `<span class="calendar-day-num">${d}</span>`;

    if (!isPast && !isLocked) {
      dayCell.addEventListener('click', () => {
        state.selectedDate = cellDate;
        state.selectedSlots = []; // Clear selections on date change
        showSummaryPanel(); // Recalculate 0
        renderCalendar();
        renderTimeSlots();
      });
    }

    grid.appendChild(dayCell);
  }
}

// renderTimeSlots: ดึงข้อมูลล่าสุดจาก Google Sheets ก่อนแสดงผล
function renderTimeSlots() {
  const slotsGrid = document.getElementById('slotsGrid');
  if (!slotsGrid) return;

  // ถ้าเชื่อมต่อ supabaseClient → fetch เฉพาะวันที่เลือก (ประหยัด Egress ~99%)
  if (state.config.supabaseUrl && state.config.supabaseKey && !state.isFetchingBookings) {
    const selectedDateStr = `${getGregorianYear(state.selectedDate)}-${String(state.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(state.selectedDate.getDate()).padStart(2, '0')}`;
    // แสดง loading indicator
    slotsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-secondary);">
      <i class="fa-solid fa-spinner fa-spin" style="font-size: 1.5rem; margin-bottom: 0.5rem;"></i>
      <div style="font-size: 0.9rem;">กำลังโหลดข้อมูลการจองล่าสุด...</div>
    </div>`;
    
    fetchBookingsFromSupabase(true, { dateOnly: selectedDateStr, includeConfig: false }).then(() => {
      renderTimeSlotsUI();
    });
  } else {
    renderTimeSlotsUI();
  }
}

// === 3-Minute Temporary Slot Hold Manager ===
async function createSlotHold(dateStr, slots) {
  const holdId = "hold_" + generateUUID();
  const expiresAt = Date.now() + (3 * 60 * 1000); // 3 minutes = 180,000 ms

  const cleanDate = (dateStr || '').split('T')[0].trim();

  // If Supabase is connected, write pending_hold entries to database first
  if (supabaseClient) {
    try {
      // 1. Direct DB check for existing active bookings/holds on target slots right before insertion
      const { data: existing, error: checkError } = await supabaseClient
        .from('bookings')
        .select('time_slot, status, admin_notes')
        .eq('booking_date', cleanDate)
        .neq('status', 'cancelled')
        .in('time_slot', slots);

      if (!checkError && existing && existing.length > 0) {
        const nowTs = Date.now();
        const activeCollisions = existing.filter(row => {
          if (row.status === 'pending_hold') {
            const match = (row.admin_notes || '').match(/\[pending_hold:(\d+):/);
            if (match) {
              const expTime = parseInt(match[1], 10);
              return nowTs < expTime; // Valid active hold by another user
            }
          }
          return true; // Confirmed booking
        });

        if (activeCollisions.length > 0) {
          console.warn("Pre-hold collision detected in Supabase DB:", activeCollisions);
          return false;
        }
      }

      const dbHolds = slots.map((slot, idx) => ({
        id: generateUUID(),
        booking_date: cleanDate,
        time_slot: slot,
        customer_name: "ลูกค้ากำลังโอนเงิน",
        phone: "0800000000",
        email: "hold@grandslam.com",
        require_coach: getRequireCoach(),
        fee: getSlotPrice(slot),
        invoice_no: "HOLD_" + generateUUID().substring(0, 12),
        receipt_no: "HOLD_" + generateUUID().substring(0, 12),
        status: "pending_hold",
        admin_notes: `[pending_hold:${expiresAt}:${holdId}]`
      }));
      const { data, error } = await supabaseClient.from('bookings').insert(dbHolds);
      if (error) {
        console.error("Supabase Hold Insert Error:", error);
        if (error.code === '23505') {
          return false; // Hold creation failed due to DB collision
        }
      }
    } catch (err) {
      console.error("Failed to sync hold to Supabase:", err);
    }
  }

  state.currentHoldId = holdId;
  state.holdExpiresAt = expiresAt;

  // Insert local hold entries into state.bookings
  slots.forEach(slot => {
    state.bookings.push({
      id: generateUUID(),
      date: dateStr,
      slot: slot,
      name: "ลูกค้ากำลังโอนเงิน",
      phone: "-",
      email: "",
      holdId: holdId,
      status: "pending_hold",
      holdExpiresAt: expiresAt,
      adminNotes: `[pending_hold:${expiresAt}:${holdId}]`,
      court: "Main Court",
      fee: getSlotPrice(slot)
    });
  });

  startHoldTimer();
  renderTimeSlotsUI();
  return true; // Successfully created hold
}

function startHoldTimer() {
  if (state.holdTimerInterval) {
    clearInterval(state.holdTimerInterval);
    state.holdTimerInterval = null;
  }

  const updateTimerUI = () => {
    if (!state.holdExpiresAt) return;
    const remainingMs = state.holdExpiresAt - Date.now();
    if (remainingMs <= 0) {
      if (state.holdTimerInterval) clearInterval(state.holdTimerInterval);
      state.holdTimerInterval = null;
      releaseSlotHold(true);
      return;
    }

    const totalSec = Math.ceil(remainingMs / 1000);
    const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    const countdownEl = document.getElementById('holdCountdownText');
    if (countdownEl) countdownEl.textContent = `${mins}:${secs}`;
  };

  updateTimerUI();
  state.holdTimerInterval = setInterval(updateTimerUI, 1000);
}

async function releaseSlotHold(isExpired = false) {
  if (state.holdTimerInterval) {
    clearInterval(state.holdTimerInterval);
    state.holdTimerInterval = null;
  }

  const holdId = state.currentHoldId;
  state.currentHoldId = null;
  state.holdExpiresAt = null;
  clearActiveHoldSession();

  if (holdId) {
    // Remove local holds
    state.bookings = state.bookings.filter(b => {
      if (b.holdId === holdId) return false;
      if (b.adminNotes && b.adminNotes.includes(holdId)) return false;
      return true;
    });

    // Delete holds from Supabase
    if (supabaseClient) {
      try {
        await supabaseClient
          .from('bookings')
          .delete()
          .like('admin_notes', `%${holdId}%`);
      } catch (err) {
        console.error("Failed to delete hold from Supabase:", err);
      }
    }
  }

  if (isExpired) {
    showToast(
      state.language === 'th'
        ? "หมดเวลาชำระเงิน (3 นาที) ระบบได้ปลดล็อคช่วงเวลาให้ผู้อื่นจองแล้ว"
        : "Payment time expired (3 mins). Slots released.",
      'error'
    );
    const invoiceModal = document.getElementById('invoiceSlipModal');
    if (invoiceModal) invoiceModal.style.display = 'none';
    const bookingModal = document.getElementById('bookingModal');
    if (bookingModal) bookingModal.style.display = 'none';
    state.selectedSlots = [];
    showSummaryPanel();
    renderTimeSlotsUI();
  }
}

const ACTIVE_HOLD_STORAGE_KEY = 'grandslam_active_hold';

function saveActiveHoldSession(sessionData) {
  try {
    localStorage.setItem(ACTIVE_HOLD_STORAGE_KEY, JSON.stringify(sessionData));
  } catch (e) {
    console.warn("Failed to save active hold session:", e);
  }
}

function loadActiveHoldSession() {
  try {
    const raw = localStorage.getItem(ACTIVE_HOLD_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function clearActiveHoldSession() {
  try {
    localStorage.removeItem(ACTIVE_HOLD_STORAGE_KEY);
  } catch (e) {
    console.warn("Failed to clear active hold session:", e);
  }
}

async function restoreActiveHoldSessionIfAny() {
  const saved = loadActiveHoldSession();
  if (!saved) return;

  if (
    !saved.holdId ||
    !saved.holdExpiresAt ||
    !saved.dateStr ||
    !Array.isArray(saved.slotsBooked) ||
    saved.slotsBooked.length === 0 ||
    !saved.invoiceNumber ||
    !saved.name
  ) {
    clearActiveHoldSession();
    return;
  }

  if (Date.now() >= saved.holdExpiresAt) {
    clearActiveHoldSession();
    return;
  }

  if (supabaseClient) {
    let allSlotsStillHeldByMe = saved.slotsBooked.every(slot =>
      state.bookings.some(b =>
        isSameDate(b.date, saved.dateStr) &&
        isSameSlot(b.slot, slot) &&
        b.status === 'pending_hold' &&
        b.holdId === saved.holdId
      )
    );
    if (!allSlotsStillHeldByMe) {
      try {
        const { data: dbRows, error: dbErr } = await supabaseClient
          .from('bookings')
          .select('id,booking_date,time_slot,status,admin_notes')
          .eq('status', 'pending_hold')
          .like('admin_notes', `%${saved.holdId}%`);
        if (!dbErr && Array.isArray(dbRows) && dbRows.length > 0) {
          const mappedRows = dbRows.map(mapSupabaseBookingRow).filter(b =>
            b.status === 'pending_hold' &&
            b.holdId === saved.holdId &&
            b.holdExpiresAt &&
            Date.now() < b.holdExpiresAt
          );
          allSlotsStillHeldByMe = saved.slotsBooked.every(slot =>
            mappedRows.some(b => isSameDate(b.date, saved.dateStr) && isSameSlot(b.slot, slot))
          );
          if (allSlotsStillHeldByMe) {
            mappedRows.forEach(mr => {
              if (!state.bookings.some(existing => existing.id === mr.id)) {
                state.bookings.push(mr);
              }
            });
          }
        }
      } catch (e) {
        console.warn("Direct Supabase hold check failed:", e);
      }
    }
    if (!allSlotsStillHeldByMe) {
      clearActiveHoldSession();
      return;
    }
  } else {
    const hasConfirmedCollision = saved.slotsBooked.some(slot =>
      state.bookings.some(b =>
        isSameDate(b.date, saved.dateStr) &&
        isSameSlot(b.slot, slot) &&
        b.status !== 'pending_hold'
      )
    );
    if (hasConfirmedCollision) {
      clearActiveHoldSession();
      return;
    }
  }

  applyRestoredHoldSession({ ...saved, fromRestore: true });
}

function applyRestoredHoldSession(session) {
  const dateParts = String(session.dateStr).split('-').map(Number);
  if (dateParts.length === 3 && !dateParts.some(isNaN)) {
    state.selectedDate = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]);
    state.currentDate = new Date(dateParts[0], dateParts[1] - 1, 1);
  }

  state.currentHoldId = session.holdId;
  state.holdExpiresAt = session.holdExpiresAt;
  state.selectedSlots = [...session.slotsBooked];
  state.pendingUserNote = session.customerNotes || '';
  state.requireCoach = !!session.isCoachRequired;

  const noCoachRadio = document.getElementById('coachNoRadio');
  const yesCoachRadio = document.getElementById('coachYesRadio');
  if (noCoachRadio && yesCoachRadio) {
    yesCoachRadio.checked = !!session.isCoachRequired;
    noCoachRadio.checked = !session.isCoachRequired;
  }

  renderCalendar();
  renderTimeSlotsUI();
  showSummaryPanel();
  startHoldTimer();

  openInvoiceSlipModal({ ...session, fromRestore: true });
  showToast(
    state.language === 'th'
      ? 'กู้คืนรายการที่อยู่ระหว่างรอแนบสลิปให้อัตโนมัติแล้ว กรุณาแนบสลิปภายในเวลาที่เหลือ'
      : 'Restored your active payment session. Please upload your slip before the timer expires.',
    'info'
  );
}

function buildSessionFromPendingHoldRows(rows) {
  if (!Array.isArray(rows) || rows.length === 0) return null;
  const nowTs = Date.now();
  const validRows = rows.filter(r => {
    const match = (r.admin_notes || '').match(/\[pending_hold:(\d+):([^:\]]+)(?::([^\]]+))?\]/);
    if (!match) return false;
    const expTime = parseInt(match[1], 10);
    return r.status === 'pending_hold' && expTime && nowTs < expTime;
  });
  if (validRows.length === 0) return null;

  const first = validRows[0];
  const match = (first.admin_notes || '').match(/\[pending_hold:(\d+):([^:\]]+)(?::([^\]]+))?\]/);
  const expTime = parseInt(match[1], 10);
  const holdId = match[2];
  const parsedInvNo = match[3] || '';
  const sameGroupRows = validRows.filter(r => (r.admin_notes || '').includes(holdId));
  const rawDate = typeof first.booking_date === 'string' ? first.booking_date.split('T')[0].trim() : formatDateString(first.booking_date);
  const rawPhone = String(first.phone || '').trim();
  const rawEmail = String(first.email || '').trim();
  const rawName = String(first.customer_name || '').trim();

  if (!rawName || rawName === 'ลูกค้ากำลังโอนเงิน') {
    return null;
  }

  return {
    holdId: holdId,
    holdExpiresAt: expTime,
    dateStr: rawDate,
    slotsBooked: sameGroupRows.map(r => r.time_slot),
    name: rawName,
    phone: rawPhone === '0800000000' ? '' : rawPhone,
    email: rawEmail === 'hold@grandslam.com' ? '' : rawEmail,
    lineIdInput: String(first.line_id_input || '').trim(),
    isCoachRequired: !!first.require_coach,
    customerNotes: String(first.customer_notes || '').trim(),
    invoiceNumber: parsedInvNo || ('INV.' + getRunningNumber('invoice'))
  };
}

async function restoreActiveHoldByLiffUserId(lineUserId) {
  if (!supabaseClient || !lineUserId || state.currentHoldId) return;
  try {
    const { data: rows, error } = await supabaseClient
      .from('bookings')
      .select('booking_date,time_slot,customer_name,phone,email,line_id_input,line_user_id,require_coach,customer_notes,status,admin_notes')
      .eq('status', 'pending_hold')
      .eq('line_user_id', lineUserId);

    if (error || !Array.isArray(rows) || rows.length === 0) return;

    const session = buildSessionFromPendingHoldRows(rows);
    if (!session) return;

    saveActiveHoldSession(session);
    applyRestoredHoldSession(session);
  } catch (err) {
    console.warn("LIFF hold recovery check failed:", err);
  }
}

function openResumeHoldModal(dateStr, slot, bookedEntry) {
  const modal = document.getElementById('resumeHoldModal');
  const slotTextEl = document.getElementById('resumeHoldSlotText');
  const inputEl = document.getElementById('resumeHoldVerifyInput');
  const errEl = document.getElementById('resumeHoldErrorText');
  const btnClose = document.getElementById('btnResumeHoldClose');
  const btnCancel = document.getElementById('btnResumeHoldCancel');
  const btnConfirm = document.getElementById('btnResumeHoldConfirm');

  if (!modal || !inputEl || !btnConfirm) return;

  if (slotTextEl) slotTextEl.textContent = `${dateStr} (${slot})`;
  inputEl.value = '';
  if (errEl) {
    errEl.style.display = 'none';
    errEl.textContent = '';
  }

  try {
    const savedProfile = localStorage.getItem('bookingProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      if (profile.phone) inputEl.value = profile.phone;
      else if (profile.name) inputEl.value = profile.name;
    }
  } catch (e) {}

  modal.style.display = 'flex';

  const closeResumeModal = () => {
    modal.style.display = 'none';
  };
  if (btnClose) btnClose.onclick = closeResumeModal;
  if (btnCancel) btnCancel.onclick = closeResumeModal;

  btnConfirm.onclick = async () => {
    const rawInput = String(inputEl.value || '').trim();
    if (rawInput.length < 2) {
      if (errEl) {
        errEl.textContent = state.language === 'th' ? 'กรุณากรอกชื่อหรือเบอร์โทรศัพท์ที่ใช้จอง' : 'Please enter your booking name or phone number.';
        errEl.style.display = 'block';
      }
      return;
    }

    if (!supabaseClient) {
      closeResumeModal();
      return;
    }

    btnConfirm.disabled = true;
    try {
      let query = supabaseClient
        .from('bookings')
        .select('booking_date,time_slot,customer_name,phone,email,line_id_input,line_user_id,require_coach,customer_notes,status,admin_notes')
        .eq('booking_date', dateStr)
        .eq('status', 'pending_hold');

      if (bookedEntry && bookedEntry.holdId) {
        query = query.like('admin_notes', `%${bookedEntry.holdId}%`);
      } else {
        query = query.eq('time_slot', slot);
      }

      const { data: holdRows, error } = await query;
      if (error || !Array.isArray(holdRows) || holdRows.length === 0) {
        if (errEl) {
          errEl.textContent = state.language === 'th' ? 'รายการนี้อาจหมดเวลา 3 นาทีแล้ว กรุณารีเฟรชและจองใหม่อีกครั้ง' : 'This session may have expired. Please refresh and book again.';
          errEl.style.display = 'block';
        }
        await fetchBookingsFromSupabase(true, { dateOnly: dateStr, includeConfig: false });
        renderTimeSlotsUI();
        return;
      }

      const session = buildSessionFromPendingHoldRows(holdRows);
      if (!session) {
        if (errEl) {
          errEl.textContent = state.language === 'th' ? 'ผู้จองยังกรอกข้อมูลไม่ถึงขั้นตอนชำระเงิน หรือหมดเวลา 3 นาทีแล้ว' : 'Booking details were not submitted before closing or session expired.';
          errEl.style.display = 'block';
        }
        return;
      }

      const inputDigits = rawInput.replace(/\D/g, '');
      const savedDigits = String(session.phone || '').replace(/\D/g, '');
      const inputNormName = rawInput.replace(/\s+/g, ' ').toLowerCase();
      const savedNormName = String(session.name || '').replace(/\s+/g, ' ').toLowerCase();

      const phoneMatched = savedDigits.length >= 6 && inputDigits.length >= 6 && inputDigits === savedDigits;
      const nameMatched = savedNormName.length >= 2 && inputNormName === savedNormName;

      if (!phoneMatched && !nameMatched) {
        if (errEl) {
          errEl.textContent = state.language === 'th'
            ? 'ชื่อหรือเบอร์โทรไม่ตรงกับรายการที่กำลังโอนเงินอยู่ กรุณาตรวจสอบอีกครั้ง'
            : 'Name or phone number does not match this pending booking.';
          errEl.style.display = 'block';
        }
        return;
      }

      closeResumeModal();
      saveActiveHoldSession(session);
      applyRestoredHoldSession(session);
    } catch (err) {
      console.error("Error resuming hold session:", err);
      if (errEl) {
        errEl.textContent = state.language === 'th' ? 'เกิดข้อผิดพลาดในการตรวจสอบ กรุณาลองใหม่' : 'Verification error. Please try again.';
        errEl.style.display = 'block';
      }
    } finally {
      btnConfirm.disabled = false;
    }
  };
}

// renderTimeSlotsUI: แสดง time slots จากข้อมูล state.bookings ปัจจุบัน
function renderTimeSlotsUI() {
  const slotsGrid = document.getElementById('slotsGrid');
  const titleEl = document.getElementById('selectedDateText');
  const activeSlotsPanel = document.getElementById('activeSlotsPanel');
  const lockedMonthPanel = document.getElementById('lockedMonthPanel');

  if (!slotsGrid || !titleEl || !activeSlotsPanel || !lockedMonthPanel) return;

  // Filter out any expired holds from local state
  const nowTs = Date.now();
  state.bookings = state.bookings.filter(b => {
    if (b.status === 'pending_hold' || (b.adminNotes && b.adminNotes.includes('[pending_hold:'))) {
      let expTime = b.holdExpiresAt;
      if (!expTime && b.adminNotes) {
        const match = b.adminNotes.match(/\[pending_hold:(\d+):/);
        if (match) expTime = parseInt(match[1], 10);
      }
      if (expTime && nowTs >= expTime) {
        return false; // Expired hold!
      }
    }
    return true;
  });

  slotsGrid.innerHTML = '';

  const dateStr = `${getGregorianYear(state.selectedDate)}-${String(state.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(state.selectedDate.getDate()).padStart(2, '0')}`;
  
  const opt = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  const displayDate = state.selectedDate.toLocaleDateString(state.language === 'th' ? 'th-TH' : 'en-US', opt);
  titleEl.textContent = `${translations[state.language].slotsTitle} ${displayDate}`;

  // Check if month is locked
  const locked = isMonthLocked(state.selectedDate);
  if (locked) {
    activeSlotsPanel.style.display = 'none';
    lockedMonthPanel.style.display = 'flex';
    return;
  } else {
    activeSlotsPanel.style.display = 'flex';
    lockedMonthPanel.style.display = 'none';
  }

  // Time Slots 08:00 - 23:00 (15 hourly slots)
  for (let hour = 8; hour < 23; hour++) {
    const startStr = String(hour).padStart(2, '0') + ":00";
    const endStr = String(hour + 1).padStart(2, '0') + ":00";
    const slot = `${startStr} - ${endStr}`;

    // ค้นหาว่า slot นี้ถูกจองหรือล็อคอยู่หรือไม่
    const bookedEntry = state.bookings.find(b => isSameDate(b.date, dateStr) && isSameSlot(b.slot, slot));
    const isBooked = !!bookedEntry;
    const isPendingHold = isBooked && (bookedEntry.status === 'pending_hold');
    const isMyHold = isPendingHold && !!state.currentHoldId && !!bookedEntry.holdId && (bookedEntry.holdId === state.currentHoldId);
    
    // Check if this slot is in the past (for today's date)
    const now = new Date();
    const isToday = state.selectedDate.toDateString() === now.toDateString();
    const isPastSlot = isToday && (hour + 1) <= now.getHours(); // slot end hour already passed
    
    const slotItem = document.createElement('div');
    
    if (isPendingHold && !isMyHold) {
      // Held by another customer (or same customer after closing browser) -> Clickable to resume if owner
      slotItem.className = 'slot-item pending-hold';
      slotItem.style.cursor = 'pointer';
      slotItem.innerHTML = `<span class="slot-time">${slot}</span><span class="slot-booker" style="font-size: 0.7rem; opacity: 0.95; display: block; margin-top: 2px;">⏳ กำลังโอนเงิน</span><span style="font-size: 0.62rem; color: #fbbf24; display: block; margin-top: 1px;">แตะเพื่อแนบสลิปต่อ</span>`;
      slotItem.addEventListener('click', () => {
        openResumeHoldModal(dateStr, slot, bookedEntry);
      });
    } else if (isBooked || isPastSlot) {
      slotItem.className = 'slot-item booked';
      if (isBooked) {
        slotItem.innerHTML = `<span class="slot-time">${slot}</span><span class="slot-booker" style="font-size: 0.7rem; opacity: 0.8; display: block; margin-top: 2px;">🔒 จองแล้ว</span>`;
      } else {
        slotItem.innerHTML = `<span class="slot-time">${slot}</span>`;
      }
    } else {
      const isSelected = state.selectedSlots.includes(slot);
      slotItem.className = `slot-item available ${isSelected ? 'selected' : ''}`;
      
      slotItem.innerHTML = `<span class="slot-time">${slot}</span>`;

      slotItem.addEventListener('click', () => {
        if (state.selectedSlots.includes(slot)) {
          state.selectedSlots = state.selectedSlots.filter(s => s !== slot);
        } else {
          state.selectedSlots.push(slot);
        }
        // ใช้ renderTimeSlotsUI โดยตรง เพื่อไม่ fetch ซ้ำตอนกดเลือก slot
        renderTimeSlotsUI();
        showSummaryPanel();
      });
    }

    slotsGrid.appendChild(slotItem);
  }
}

// Show Summary Widget Panel - ALWAYS visible and starts at 0 ฿
function showSummaryPanel() {
  const panel = document.getElementById('bookingSummaryPanel');
  if (!panel) return;

  panel.style.display = 'block';

  let total = 0;
  let dayHours = 0;
  let nightHours = 0;
  
  state.selectedSlots.forEach(slot => {
    const startHourStr = slot.split(' - ')[0]; // e.g. "08:00"
    const startHour = parseInt(startHourStr.split(':')[0], 10);
    
    if (startHour >= 8 && startHour < 16) {
      dayHours++;
      total += state.config.rateDay;
    } else {
      nightHours++;
      total += state.config.rateNight;
    }
  });

  const count = state.selectedSlots.length;
  
  // Breakdown UI
  const breakdownContainer = document.getElementById('summaryFeeBreakdown');
  if (breakdownContainer) {
    let html = '';
    if (dayHours > 0) {
      html += `
        <div class="summary-row">
          <span>ช่วงกลางวัน 08:00-16:00 (${state.config.rateDay} ฿/ชม.)</span>
          <span class="summary-value">${(dayHours * state.config.rateDay).toLocaleString()} ฿</span>
        </div>`;
    }
    if (nightHours > 0) {
      html += `
        <div class="summary-row">
          <span>ช่วงเย็น 16:00-23:00 (${state.config.rateNight} ฿/ชม.)</span>
          <span class="summary-value">${(nightHours * state.config.rateNight).toLocaleString()} ฿</span>
        </div>`;
    }
    
    // Fallback if empty
    if (count === 0) {
      html = `
        <div class="summary-row">
          <span data-translate="summaryCourt">${translations[state.language].summaryCourt || 'ค่าบริการสนาม (Court Rental Fee)'}</span>
          <span class="summary-value">0 ฿</span>
        </div>`;
    }
    
    breakdownContainer.innerHTML = html;
  }

  document.getElementById('summaryTotalFee').textContent = `${total.toLocaleString()} ฿`;

  // Render the customer notice card dynamically
  const noticeCard = document.getElementById('customerNoticeCard');
  const noticeContent = document.getElementById('customerNoticeContent');
  if (noticeCard && noticeContent) {
    if (state.config.bookingNotice && state.config.bookingNotice.trim() !== "") {
      const escapedNotice = state.config.bookingNotice
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;")
        .replace(/\n/g, "<br>");
      noticeContent.innerHTML = escapedNotice;
      noticeCard.style.display = 'flex';
    } else {
      noticeCard.style.display = 'none';
    }
  }

  // Disable button if no slot is selected
  const bookBtn = document.getElementById('btnBookNow');
  if (bookBtn) {
    if (count === 0) {
      bookBtn.disabled = true;
      bookBtn.style.opacity = '0.5';
      bookBtn.style.cursor = 'not-allowed';
    } else {
      bookBtn.disabled = false;
      bookBtn.style.opacity = '1';
      bookBtn.style.cursor = 'pointer';
    }
  }
}

function hideSummaryPanel() {
  // Overridden: Instead of hiding, reset and show 0 ฿
  showSummaryPanel();
}

// ----------------------------------------------------
// Booking Wizard flow
// ----------------------------------------------------
function initBookingWizard() {
  const noCoachRadio = document.getElementById('coachNoRadio');
  const yesCoachRadio = document.getElementById('coachYesRadio');

  const updateCoachState = () => {
    const isCoach = getRequireCoach();
    state.requireCoach = isCoach;
    showSummaryPanel();
  };

  if (noCoachRadio && yesCoachRadio) {
    ['change', 'click', 'input'].forEach(evtType => {
      noCoachRadio.addEventListener(evtType, updateCoachState);
      yesCoachRadio.addEventListener(evtType, updateCoachState);
    });

    noCoachRadio.closest('label')?.addEventListener('click', () => {
      noCoachRadio.checked = true;
      yesCoachRadio.checked = false;
      updateCoachState();
    });
    yesCoachRadio.closest('label')?.addEventListener('click', () => {
      yesCoachRadio.checked = true;
      noCoachRadio.checked = false;
      updateCoachState();
    });
  }

  // Booking Modal triggers
  const btnBookNow = document.getElementById('btnBookNow');
  const modal = document.getElementById('bookingModal');
  const btnModalClose = document.getElementById('btnModalClose');
  const btnModalCancel = document.getElementById('btnModalCancel');
  const btnModalConfirm = document.getElementById('btnModalConfirm');

  if (btnBookNow && modal) {
    btnBookNow.addEventListener('click', async () => {
      if (state.selectedSlots.length === 0) {
        showToast(translations[state.language].toastSelectSlot, 'error');
        return;
      }
      
      // Check if selected slots were recently held or booked by someone else
      const dateStr = `${getGregorianYear(state.selectedDate)}-${String(state.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(state.selectedDate.getDate()).padStart(2, '0')}`;
      
      if (state.config.supabaseUrl && state.config.supabaseKey) {
        showToast(state.language === 'th' ? 'กำลังตรวจสอบสถานะเวลาว่าง...' : 'Checking availability...', 'info');
        await fetchBookingsFromSupabase(true, { dateOnly: dateStr, includeConfig: false });
      }

      const nowTs = Date.now();
      const collisionSlots = state.selectedSlots.filter(slot =>
        state.bookings.some(b => {
          if (!isSameDate(b.date, dateStr) || !isSameSlot(b.slot, slot)) return false;
          if (b.status === 'pending_hold') {
            return b.holdExpiresAt && nowTs < b.holdExpiresAt && b.holdId !== state.currentHoldId;
          }
          return true;
        })
      );

      if (collisionSlots.length > 0) {
        const collisionMsg = state.language === 'th'
          ? `ขออภัย เวลา ${collisionSlots.join(', ')} มีผู้ใช้งานท่านอื่นกำลังทำรายการโอนเงินหรือถูกจองไปแล้ว!`
          : `Slots ${collisionSlots.join(', ')} are currently being booked or already reserved!`;
        showToast(collisionMsg, 'error');
        state.selectedSlots = state.selectedSlots.filter(s => !collisionSlots.includes(s));
        renderTimeSlotsUI();
        showSummaryPanel();
        return;
      }

      // ล็อคระดับฐานข้อมูลทันทีที่กดปุ่มเริ่มจองสนาม (คนอื่นจะไม่สามารถกดเลือกได้ทันที)
      const holdSuccess = await createSlotHold(dateStr, state.selectedSlots);
      if (!holdSuccess) {
        const collisionMsg = state.language === 'th'
          ? `ขออภัย เวลา ${state.selectedSlots.join(', ')} มีผู้ใช้งานท่านอื่นกำลังทำรายการโอนเงินหรือถูกจองไปแล้ว!`
          : `Slots ${state.selectedSlots.join(', ')} are currently being booked or already reserved!`;
        showToast(collisionMsg, 'error');
        await fetchBookingsFromSupabase(true, { dateOnly: dateStr, includeConfig: false });
        renderTimeSlotsUI();
        showSummaryPanel();
        return;
      }
      
      const opt = { day: 'numeric', month: 'long', year: 'numeric' };
      const dateText = state.selectedDate.toLocaleDateString(state.language === 'th' ? 'th-TH' : 'en-US', opt);
      const sortedSlots = [...state.selectedSlots].sort();

      document.getElementById('modalSelectedDate').textContent = dateText;
      document.getElementById('modalSelectedSlot').textContent = sortedSlots.join(', ');
      document.getElementById('modalSelectedCoach').textContent = getRequireCoach() ? 
        translations[state.language].txtNeedCoach : translations[state.language].txtNoCoach;
      
      // Pre-fill user profile from localStorage if exists
      try {
        const savedProfile = localStorage.getItem('bookingProfile');
        if (savedProfile) {
          const profile = JSON.parse(savedProfile);
          if (profile.name) document.getElementById('custName').value = profile.name;
          if (profile.phone) document.getElementById('custPhone').value = profile.phone;
          if (profile.email) document.getElementById('custEmail').value = profile.email;
          if (profile.carPlate) document.getElementById('custVehicle').value = profile.carPlate;
        }
      } catch (e) {
        console.error("Failed to load booking profile from localStorage:", e);
      }

      // Reset checkbox state and disable confirm button
      const checkPrivacy = document.getElementById('consentPrivacyCheck');
      if (checkPrivacy) checkPrivacy.checked = false;
      if (btnModalConfirm) {
        btnModalConfirm.disabled = true;
        btnModalConfirm.style.opacity = '0.5';
        btnModalConfirm.style.cursor = 'not-allowed';
      }

      modal.style.display = 'flex';
    });
  }

  const closeModal = () => {
    modal.style.display = 'none';
    document.getElementById('custName').value = '';
    document.getElementById('custPhone').value = '';
    document.getElementById('custEmail').value = '';
    document.getElementById('custVehicle').value = '';
    if (document.getElementById('custCustomerNote')) document.getElementById('custCustomerNote').value = '';
    const checkPrivacy = document.getElementById('consentPrivacyCheck');
    if (checkPrivacy) checkPrivacy.checked = false;
    if (btnModalConfirm) {
      btnModalConfirm.disabled = true;
      btnModalConfirm.style.opacity = '0.5';
      btnModalConfirm.style.cursor = 'not-allowed';
    }
    // Release hold if user closes/cancels modal 1 before confirming
    if (state.currentHoldId && !state.isTransitioningToInvoice && document.getElementById('invoiceSlipModal').style.display !== 'flex') {
      releaseSlotHold(false);
    }
  };

  if (btnModalClose) btnModalClose.addEventListener('click', closeModal);
  if (btnModalCancel) btnModalCancel.addEventListener('click', closeModal);

  // Auto-fill logic for existing customers
  const checkAutoFill = () => {
    const custNameInput = document.getElementById('custName');
    const custPhoneInput = document.getElementById('custPhone');
    const custCarPlateInput = document.getElementById('custVehicle');
    const custEmailInput = document.getElementById('custEmail');
    
    if (custNameInput && custPhoneInput) {
      const nameVal = custNameInput.value.trim().toLowerCase();
      const phoneVal = custPhoneInput.value.trim();
      
      if (nameVal && phoneVal) {
        // Find past booking
        const match = state.bookings.find(b => 
          b.name.toLowerCase() === nameVal && b.phone === phoneVal
        );
        
        if (match) {
          if (match.lineIdInput && custCarPlateInput && !custCarPlateInput.value) {
            custCarPlateInput.value = match.lineIdInput;
          }
          if (match.email && custEmailInput && !custEmailInput.value) {
            custEmailInput.value = match.email;
          }
        }
      }
    }
  };

  const custNameInput = document.getElementById('custName');
  const custPhoneInput = document.getElementById('custPhone');
  if (custNameInput) custNameInput.addEventListener('blur', checkAutoFill);
  if (custPhoneInput) custPhoneInput.addEventListener('blur', checkAutoFill);

  // Privacy consent toggle logic
  const checkPrivacy = document.getElementById('consentPrivacyCheck');
  if (checkPrivacy && btnModalConfirm) {
    checkPrivacy.addEventListener('change', () => {
      if (checkPrivacy.checked) {
        btnModalConfirm.disabled = false;
        btnModalConfirm.style.opacity = '1';
        btnModalConfirm.style.cursor = 'pointer';
      } else {
        btnModalConfirm.disabled = true;
        btnModalConfirm.style.opacity = '0.5';
        btnModalConfirm.style.cursor = 'not-allowed';
      }
    });
  }

  // Privacy Policy modal show/hide handlers
  const privacyModal = document.getElementById('privacyNoticeModal');
  const linkPrivacy = document.getElementById('linkPrivacyNotice');
  const btnPrivacyCloseX = document.getElementById('btnPrivacyCloseX');
  const btnPrivacyCloseOk = document.getElementById('btnPrivacyCloseOk');

  if (linkPrivacy && privacyModal) {
    linkPrivacy.addEventListener('click', (e) => {
      e.preventDefault();
      privacyModal.style.display = 'flex';
    });
  }

  const closePrivacy = () => {
    if (privacyModal) privacyModal.style.display = 'none';
  };

  if (btnPrivacyCloseX) btnPrivacyCloseX.addEventListener('click', closePrivacy);
  if (btnPrivacyCloseOk) btnPrivacyCloseOk.addEventListener('click', closePrivacy);

  if (btnModalConfirm) {
    btnModalConfirm.addEventListener('click', async () => {
      const nameInput = document.getElementById('custName');
      const phoneInput = document.getElementById('custPhone');
      const emailInput = document.getElementById('custEmail');

      if (!nameInput || !phoneInput || !emailInput) return;

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const email = emailInput.value.trim();
      const lineIdInput = document.getElementById('custVehicle')?.value.trim() || '';
      const userNote = document.getElementById('custCustomerNote')?.value.trim() || '';
      state.pendingUserNote = userNote;

      if (!name) {
        showToast(translations[state.language].toastFillRequired, 'error');
        return;
      }

      // Safe email pattern check (if provided)
      if (email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
          showToast(translations[state.language].toastInvalidEmail, 'error');
          return;
        }
      }

      // === Double-check กับ Google Sheets ก่อนจอง ===
      // Fetch ข้อมูลล่าสุดเพื่อป้องกันการจอง slot ที่คนอื่นเพิ่งจองไป
      const dateStr = `${getGregorianYear(state.selectedDate)}-${String(state.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(state.selectedDate.getDate()).padStart(2, '0')}`;
      
      if (state.config.supabaseUrl && state.config.supabaseKey) {
        showToast(state.language === 'th' ? 'กำลังตรวจสอบสถานะเวลาว่าง...' : 'Checking availability...', 'info');
        await fetchBookingsFromSupabase(true, { dateOnly: dateStr, includeConfig: false });
      }
      
      // ตรวจสอบ collision หลัง fetch ล่าสุด (รวมทั้งเวลาที่ผู้อื่นกำลังทำรายการโอนเงินอยู่)
      const nowTs = Date.now();
      const collisionSlots = state.selectedSlots.filter(slot => 
        state.bookings.some(b => {
          if (!isSameDate(b.date, dateStr) || !isSameSlot(b.slot, slot)) return false;
          if (b.status === 'pending_hold') {
            const isHoldActive = b.holdExpiresAt ? (nowTs < b.holdExpiresAt) : false;
            if (!isHoldActive) return false; // Expired or invalid hold is NOT a collision
            return b.holdId !== state.currentHoldId; // Collision only if held by another active hold session
          }
          return true; // Confirmed booking collision
        })
      );

      if (collisionSlots.length > 0) {
        const collisionMsg = state.language === 'th' 
          ? `ขออภัย เวลา ${collisionSlots.join(', ')} มีผู้ใช้งานท่านอื่นกำลังทำรายการโอนเงินหรือถูกจองไปแล้ว! กรุณาเลือกเวลาใหม่` 
          : `Slots ${collisionSlots.join(', ')} are currently being booked or already reserved! Please choose another time.`;
        showToast(collisionMsg, 'error');
        // ลบ slot ที่ชนออกจากที่เลือก
        state.selectedSlots = state.selectedSlots.filter(s => !collisionSlots.includes(s));
        closeModal();
        renderTimeSlotsUI();
        showSummaryPanel();
        return;
      }

      // ตรวจสอบว่า Hold ยังคงอยู่และไม่หมดอายุ
      if (!state.currentHoldId || !state.holdExpiresAt || Date.now() >= state.holdExpiresAt) {
        showToast(state.language === 'th' ? 'หมดเวลาทำรายการ (3 นาที) กรุณาเริ่มจองใหม่อีกครั้ง' : 'Session expired (3 mins). Please try again.', 'error');
        closeModal();
        await fetchBookingsFromSupabase(true, { dateOnly: dateStr, includeConfig: false });
        renderTimeSlotsUI();
        showSummaryPanel();
        return;
      }

      // Generate Invoice
      const invoiceNumber = 'INV.' + getRunningNumber('invoice');
      const activeSession = {
        holdId: state.currentHoldId,
        holdExpiresAt: state.holdExpiresAt,
        dateStr: dateStr,
        slotsBooked: [...state.selectedSlots],
        name: name,
        phone: phone,
        email: email,
        lineIdInput: lineIdInput,
        isCoachRequired: getRequireCoach(),
        customerNotes: userNote,
        invoiceNumber: invoiceNumber
      };

      // Hide booking modal, then open invoice modal
      state.isTransitioningToInvoice = true;
      closeModal();
      state.isTransitioningToInvoice = false;

      openInvoiceSlipModal(activeSession);
    });
  }
}

function openInvoiceSlipModal(session) {
  const dateStr = session.dateStr;
  const slotsBooked = Array.isArray(session.slotsBooked) ? [...session.slotsBooked] : [...state.selectedSlots];
  const name = session.name || '';
  const phone = session.phone || '';
  const email = session.email || '';
  const lineIdInput = session.lineIdInput || '';
  const invoiceNumber = session.invoiceNumber || ('INV.' + getRunningNumber('invoice'));
  const sessionCoachRequired = (typeof session.isCoachRequired === 'boolean') ? session.isCoachRequired : getRequireCoach();

  const invoiceAmount = calculateTotalFee();
  const invoiceDate = state.selectedDate.toLocaleDateString(state.language === 'th' ? 'th-TH' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });

  document.getElementById('invoiceNumber').textContent = invoiceNumber;
  document.getElementById('invoiceCustName').textContent = name;
  document.getElementById('invoiceDate').textContent = invoiceDate;
  document.getElementById('invoiceAmount').textContent = `${invoiceAmount.toLocaleString()} ฿`;

  // Reset Slip UI
  state.currentSlipFile = null;
  const fileInputEl = document.getElementById('slipUpload') || document.getElementById('slipInput');
  if (fileInputEl) fileInputEl.value = '';
  if (document.getElementById('slipValidationLoader')) document.getElementById('slipValidationLoader').style.display = 'none';
  if (document.getElementById('promptPayBox')) document.getElementById('promptPayBox').style.display = 'block';
  if (document.getElementById('slipUploadGroup')) document.getElementById('slipUploadGroup').style.display = 'block';
  if (document.getElementById('receiptBox')) document.getElementById('receiptBox').style.display = 'none';
  document.getElementById('btnConfirmPayment').style.display = 'block';
  document.getElementById('btnFinishBooking').style.display = 'none';

  document.getElementById('invoiceSlipModal').style.display = 'flex';

  // Persist active hold session to localStorage AND Supabase pending_hold row so returning after closing browser restores cleanly
  if (state.currentHoldId && state.holdExpiresAt) {
    const notesToSave = state.pendingUserNote || session.customerNotes || '';
    saveActiveHoldSession({
      holdId: state.currentHoldId,
      holdExpiresAt: state.holdExpiresAt,
      dateStr: dateStr,
      slotsBooked: slotsBooked,
      name: name,
      phone: phone,
      email: email,
      lineIdInput: lineIdInput,
      isCoachRequired: sessionCoachRequired,
      customerNotes: notesToSave,
      invoiceNumber: invoiceNumber
    });

    if (supabaseClient && !session.fromRestore && name) {
      supabaseClient
        .from('bookings')
        .update({
          customer_name: name,
          phone: phone || '0800000000',
          email: email || 'hold@grandslam.com',
          line_id_input: lineIdInput || '',
          line_user_id: state.liffProfile ? state.liffProfile.userId : '',
          require_coach: sessionCoachRequired,
          customer_notes: notesToSave,
          admin_notes: `[pending_hold:${state.holdExpiresAt}:${state.currentHoldId}:${invoiceNumber}]`
        })
        .eq('booking_date', dateStr)
        .eq('status', 'pending_hold')
        .like('admin_notes', `%${state.currentHoldId}%`)
        .then(({ error }) => {
          if (error) console.warn("Failed to sync hold metadata to Supabase:", error);
        });
    }
  }

  if (state.holdExpiresAt) {
    const remainingMs = state.holdExpiresAt - Date.now();
    if (remainingMs > 0) {
      const totalSec = Math.ceil(remainingMs / 1000);
      const mins = String(Math.floor(totalSec / 60)).padStart(2, '0');
      const secs = String(totalSec % 60).padStart(2, '0');
      const countdownEl = document.getElementById('holdCountdownText');
      if (countdownEl) countdownEl.textContent = `${mins}:${secs}`;
    }
  }

  // Setup Slip Upload Flow
  const btnConfirmPayment = document.getElementById('btnConfirmPayment');
  const btnFinishBooking = document.getElementById('btnFinishBooking');
  let receiptNumber = '';
  // Guard flags: prevent double-click while processing, and prevent stale closures from
  // a previous modal session from running when the modal is reopened.
  let isConfirmProcessing = false;
  let isFinishProcessing = false;

  btnConfirmPayment.onclick = () => {
    // Prevent double-click while image is being compressed
    if (isConfirmProcessing) return;

    const fileInput = document.getElementById('slipUpload') || document.getElementById('slipInput');
    if (!fileInput.files || fileInput.files.length === 0) {
      showToast('กรุณาแนบหลักฐานการโอนเงินก่อนแจ้งชำระ', 'error');
      return;
    }

    const file = fileInput.files[0];

    // 1. ตรวจสอบขนาดไฟล์รูปถ่ายจากมือถือ (ไม่เกิน 3MB)
    if (file.size > 3 * 1024 * 1024) {
      showToast(state.language === 'th' ? 'ขนาดไฟล์รูปภาพห้ามเกิน 3MB' : 'Image size cannot exceed 3MB', 'error');
      return;
    }

    // 2. ตรวจสอบนามสกุลและประเภทไฟล์ (jpeg, png, jpg)
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    const fileExt = file.name.split('.').pop().toLowerCase();
    const allowedExts = ['jpeg', 'jpg', 'png'];
    if (!allowedTypes.includes(file.type) && !allowedExts.includes(fileExt)) {
      showToast(state.language === 'th' ? 'รองรับเฉพาะไฟล์รูปภาพ (jpeg, png, jpg) เท่านั้น' : 'Only image files (jpeg, png, jpg) are allowed', 'error');
      return;
    }

    isConfirmProcessing = true; // Lock until image compression finishes
    btnConfirmPayment.style.display = 'none';
    document.getElementById('slipValidationLoader').style.display = 'block';

    const handleSlipReadError = () => {
      isConfirmProcessing = false;
      if (document.getElementById('slipValidationLoader')) document.getElementById('slipValidationLoader').style.display = 'none';
      btnConfirmPayment.style.display = 'block';
      showToast(state.language === 'th' ? 'ไม่สามารถอ่านไฟล์รูปภาพได้ กรุณาลองใหม่' : 'Cannot read image file. Please try again.', 'error');
    };

    const finalizeSlipReady = (slipFile) => {
      state.currentSlipFile = slipFile;
      if (document.getElementById('slipValidationLoader')) document.getElementById('slipValidationLoader').style.display = 'none';
      receiptNumber = 'R.' + invoiceNumber.replace('INV.', '');
      document.getElementById('receiptNumber').textContent = receiptNumber;
      if (document.getElementById('promptPayBox')) document.getElementById('promptPayBox').style.display = 'none';
      if (document.getElementById('slipUploadGroup')) document.getElementById('slipUploadGroup').style.display = 'none';
      document.getElementById('receiptBox').style.display = 'block';
      btnFinishBooking.style.display = 'block';
      isConfirmProcessing = false; // Unlock only after slip file is 100% ready
    };

    const reader = new FileReader();
    reader.onerror = handleSlipReadError;
    reader.onloadend = () => {
      if (!reader.result) {
        handleSlipReadError();
        return;
      }
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        receiptNumber = 'R.' + invoiceNumber.replace('INV.', '');

        // Wait for canvas.toBlob to finish before showing btnFinishBooking; fallback to original file (<= 3MB) if blob is null
        try {
          canvas.toBlob((blob) => {
            if (blob) {
              let finalFile = blob;
              try {
                finalFile = new File([blob], `${receiptNumber}.jpg`, { type: 'image/jpeg' });
              } catch (fileCtorErr) {
                blob.name = `${receiptNumber}.jpg`;
              }
              finalizeSlipReady(finalFile);
            } else {
              finalizeSlipReady(file);
            }
          }, 'image/jpeg', 0.7);
        } catch (toBlobErr) {
          finalizeSlipReady(file);
        }
      };
      img.onerror = handleSlipReadError;
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  btnFinishBooking.onclick = async () => {
    // Prevent double-click while booking/upload is in progress
    if (isFinishProcessing) return;
    isFinishProcessing = true;

    try {
      const currentSlotsBooked = state.selectedSlots.length > 0 ? [...state.selectedSlots] : [...slotsBooked];
      const fileInputEl = document.getElementById('slipUpload') || document.getElementById('slipInput');
      const slipFileToUpload = state.currentSlipFile || (fileInputEl && fileInputEl.files && fileInputEl.files[0]) || null;

      if (supabaseClient && !slipFileToUpload) {
        showToast(state.language === 'th' ? 'ไม่พบไฟล์สลิป กรุณาแนบหลักฐานการโอนเงินใหม่อีกครั้ง' : 'Payment slip file missing. Please re-attach your slip.', 'error');
        return;
      }

      showToast(translations[state.language].toastGasSyncing, 'info');

      let hasCollision = false;
      let hasError = false;
      let gasErrorMessage = '';

      // 1. Upload payment slip to Supabase Storage if file exists
      let slipUrl = '';
      if (slipFileToUpload && supabaseClient) {
        try {
          const rawName = slipFileToUpload.name || `${receiptNumber}.jpg`;
          const fileExt = rawName.split('.').pop() || 'jpg';
          const timestamp = Date.now();
          const fileName = `${receiptNumber}_${timestamp}.${fileExt}`;
          const { data, error: uploadError } = await supabaseClient.storage
            .from('slips')
            .upload(fileName, slipFileToUpload);

          if (uploadError) throw uploadError;

          const { data: { publicUrl } } = supabaseClient.storage
            .from('slips')
            .getPublicUrl(fileName);

          slipUrl = publicUrl;
        } catch (err) {
          console.error("Storage upload failed:", err);
          showToast(state.language === 'th'
            ? 'อัปโหลดหลักฐานการชำระเงินไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'
            : 'Failed to upload payment slip. Please try again.', 'error');
          return;
        }
      }

      // Close modal after successful upload
      document.getElementById('invoiceSlipModal').style.display = 'none';

      // Stop hold timer interval and clear hold session
      if (state.holdTimerInterval) {
        clearInterval(state.holdTimerInterval);
        state.holdTimerInterval = null;
      }
      const activeHoldId = state.currentHoldId;
      state.currentHoldId = null;
      state.holdExpiresAt = null;
      clearActiveHoldSession();

      const isCoachRequired = sessionCoachRequired;
      const customerNotesForNotif = String(state.pendingUserNote || session.customerNotes || '').trim();

      // 2. Insert/Update bookings in Supabase atomically via RPC
      let batchResult;
      if (supabaseClient) {
        batchResult = await confirmBatchBookingsInSupabase({
          dateStr,
          slotsBooked: currentSlotsBooked,
          name,
          phone,
          email,
          lineIdInput,
          lineUserId: state.liffProfile ? state.liffProfile.userId : '',
          slipUrl,
          invoiceNumber,
          receiptNumber,
          isCoachRequired,
          activeHoldId,
          customerNotes: customerNotesForNotif,
          court: "Main Court"
        });
      } else {
        batchResult = { status: "local" };
      }

      if (batchResult && batchResult.status === "collision") {
        hasCollision = true;
        if (batchResult.conflictSlots && batchResult.conflictSlots.length > 0) {
          gasErrorMessage = batchResult.conflictSlots.join(', ');
        }
      } else if (batchResult && batchResult.status === "local") {
        for (const slot of currentSlotsBooked) {
          const bookingId = generateUUID();
          const slotPrice = getSlotPrice(slot);
          const newBooking = {
            id: bookingId,
            date: dateStr,
            slot: slot,
            name: name,
            phone: phone,
            email: email,
            lineIdInput: lineIdInput,
            lineUserId: state.liffProfile ? state.liffProfile.userId : '',
            slipUrl: slipUrl,
            court: "Main Court",
            requireCoach: isCoachRequired,
            fee: slotPrice,
            invoiceNo: invoiceNumber,
            receiptNo: receiptNumber,
            customerNotes: customerNotesForNotif,
            adminNotes: ''
          };
          state.bookings.push(newBooking);
          const courtTx = {
            id: 'tx_b_' + bookingId,
            date: dateStr,
            type: 'income',
            category: 'Court Rental',
            amount: slotPrice,
            description: `ค่าเช่าสนาม: คุณ ${name} (${slot}) [Receipt: ${receiptNumber}]` + (isCoachRequired ? ' (+โค้ช)' : '')
          };
          await addTransactionToSupabase(courtTx);
        }
      } else if (batchResult && batchResult.status !== "success") {
        hasError = true;
        if (batchResult.message) {
          gasErrorMessage = batchResult.message;
        }
      }

      saveStateToStorage();

      state.selectedSlots = [];
      state.pendingUserNote = '';
      showSummaryPanel(); // Resets back to 0 ฿

      if (hasCollision) {
        const conflictText = gasErrorMessage ? ` (${gasErrorMessage})` : '';
        showToast(translations[state.language].toastBookingCollision + conflictText, 'error');
      } else if (hasError) {
        let errorMsg = translations[state.language].toastGasFail;
        if (gasErrorMessage) {
          errorMsg += `: ${gasErrorMessage}`;
        }
        showToast(errorMsg, 'error');
      } else {
        // Trigger notifications & Google Sheets/Calendar sync via GAS (ONLY AFTER SUPABASE SUCCEEDS!)
        // Wait up to 12s for GAS to receive and process the request so customers don't close the browser prematurely.
        if (state.config.gasUrl) {
          showToast(
            state.language === 'th'
              ? 'บันทึกคิวสำเร็จ! กำลังส่งข้อมูลเข้า Google และแจ้งเตือนแอดมิน...'
              : 'Booking saved! Syncing to Google and notifying admin...',
            'info'
          );
          await Promise.race([
            sendBookingConfirmationNotifications({
              bookingKey: `${invoiceNumber}_${Date.now()}`,
              name: name,
              phone: phone || '-',
              email: email,
              date: dateStr,
              slots: currentSlotsBooked,
              invoiceNo: invoiceNumber,
              receiptNo: receiptNumber || ('R.' + invoiceNumber.replace('INV.', '')),
              lineIdInput: lineIdInput,
              lineUserId: state.liffProfile ? state.liffProfile.userId : '',
              requireCoach: isCoachRequired,
              customerNotes: customerNotesForNotif,
              slipUrl: slipUrl,
              court: "Main Court"
            }),
            new Promise(resolve => setTimeout(resolve, 12000))
          ]);
        }

        // Supabase recorded 100% successfully!
        showToast(translations[state.language].toastBookingSuccess, 'success');

        // Reset coach selection to default "No Coach" for next booking
        const noCoachRadio = document.getElementById('coachNoRadio');
        const yesCoachRadio = document.getElementById('coachYesRadio');
        if (noCoachRadio && yesCoachRadio) {
          noCoachRadio.checked = true;
          yesCoachRadio.checked = false;
          state.requireCoach = false;
        }

        // Save booking profile to localStorage for auto-filling next time
        try {
          localStorage.setItem('bookingProfile', JSON.stringify({
            name: name,
            phone: phone,
            email: email,
            carPlate: lineIdInput
          }));
        } catch (e) {
          console.error("Failed to save booking profile to localStorage:", e);
        }
      }

      // Clean up temporary slip file reference
      state.currentSlipFile = null;

      await fetchBookingsFromSupabase(false, { dateOnly: dateStr, fullCols: state.isAdminLoggedIn, includeConfig: false });
      if (state.isAdminLoggedIn) {
        await fetchTransactionsFromSupabase();
      }
      renderCalendar();
      renderTimeSlotsUI();
      if (state.isAdminLoggedIn && document.getElementById('admin').classList.contains('active')) {
        renderAdminDashboard();
      }
    } finally {
      isFinishProcessing = false; // Always unlock after entire flow completes or errors out
    }
  };

  // Close invoice modal if clicked X
  document.getElementById('btnInvoiceClose').onclick = () => {
    document.getElementById('invoiceSlipModal').style.display = 'none';
    releaseSlotHold(false);
    state.selectedSlots = [];
    showSummaryPanel();
    renderTimeSlots();
  };
}

async function sendBookingConfirmationNotifications(info) {
  try {
    const payload = {
      action: "sendConfirmation",
      ...info
    };
    const res = await sendGasRequest(payload);
    if (!res) {
      console.error("GAS returned null/empty response.");
      showToast(state.language === 'th' ? "การซิงก์ Google ไม่ตอบกลับ" : "Google sync did not respond", 'error');
      return null;
    }
    if (res.status === "error") {
      console.error("GAS returned error:", res.message || res);
      showToast((state.language === 'th' ? "การส่งข้อมูล Google ล้มเหลว: " : "Google sync error: ") + (res.message || "Unknown error"), 'error');
      return res;
    }
    if (res.status === "warning" && res.warnings) {
      console.warn("GAS notification warnings:", res.warnings);
    }
    if ((res.status === "success" || res.status === "warning") && res.calendarEventIds && res.uuids && supabaseClient) {
      for (let i = 0; i < res.uuids.length; i++) {
        const bId = res.uuids[i];
        const cId = res.calendarEventIds[i];
        if (bId && cId) {
          const { error } = await supabaseClient
            .from('bookings')
            .update({ calendar_event_id: cId })
            .eq('id', bId);
          if (error) {
            console.error("Failed to update calendar_event_id in Supabase for booking", bId, error);
          } else {
            const localB = state.bookings.find(b => b.id === bId);
            if (localB) {
              localB.calendarEventId = cId;
            }
          }
        }
      }
      saveStateToStorage();
    }
    return res;
  } catch (err) {
    console.error("GAS notification trigger failed:", err);
    showToast(state.language === 'th' ? "เกิดข้อผิดพลาดในการเชื่อมต่อ Google" : "Google connection failed", 'error');
    return null;
  }
}

// ฟังก์ชันบันทึกประวัติการดำเนินการของแอดมินไปยัง Google Sheets
async function logAdminActionToGas(actionType, name, phone, details) {
  if (!state.config.gasUrl) return;
  try {
    const payload = {
      action: "logAdminAction",
      actionType: actionType,
      name: name,
      phone: phone,
      details: details
    };
    await sendGasRequest(payload);
    // รีเฟรชตารางประวัติทันทีหลังบันทึกสำเร็จ
    fetchAdminLogsFromGas();
  } catch (err) {
    console.error("Failed to log admin action:", err);
  }
}

// ฟังก์ชันดึงข้อมูลประวัติการดำเนินการของแอดมินมาแสดงผล
async function fetchAdminLogsFromGas() {
  const container = document.getElementById('adminLogsTableBody');
  if (!container) return;
  if (!state.config.gasUrl) {
    container.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 2rem;">ไม่ได้กำหนด Google Apps Script Web App URL</td></tr>`;
    return;
  }
  
  try {
    const response = await sendGasRequest({ action: "getAdminLogs" });
    if (response && response.status === "success" && response.logs) {
      if (response.logs.length === 0) {
        container.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 2rem;">ไม่มีประวัติการดำเนินการในระบบ</td></tr>`;
        return;
      }
      
      container.innerHTML = response.logs.map(log => `
        <tr>
          <td style="font-family: monospace; white-space: nowrap;">${escapeHTML(log.timestamp)}</td>
          <td><span style="display: inline-block; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.8rem; font-weight: 600; background: rgba(163, 230, 53, 0.1); color: var(--accent-color); border: 1px solid rgba(163, 230, 53, 0.2);">${escapeHTML(log.actionType)}</span></td>
          <td style="font-weight: 500;">${escapeHTML(log.name)}</td>
          <td style="font-family: monospace;">${escapeHTML(log.phone)}</td>
          <td style="color: var(--text-secondary); font-size: 0.9rem;">${escapeHTML(log.details)}</td>
        </tr>
      `).join('');
    } else {
      container.innerHTML = `<tr><td colspan="5" style="text-align: center; color: #ef4444; padding: 2rem;">โหลดประวัติการทำงานล้มเหลว: ${escapeHTML(response ? response.message : 'Unknown response')}</td></tr>`;
    }
  } catch (err) {
    console.error("Failed to fetch admin logs:", err);
    container.innerHTML = `<tr><td colspan="5" style="text-align: center; color: #ef4444; padding: 2rem;">เกิดข้อผิดพลาดในการโหลดประวัติ</td></tr>`;
  }
}

// ----------------------------------------------------
// Admin Gate Authentication
// ----------------------------------------------------
function initAdminAuth() {
  const loginBtn = document.getElementById('btnLogin');
  const passwordInput = document.getElementById('adminPassword');

  // [Fix 3] Login attempt counter — ป้องกัน brute force (5 ครั้ง → ล็อค 60 วินาที)
  let loginAttempts = 0;
  const MAX_LOGIN_ATTEMPTS = 5;
  const LOCKOUT_MS = 60000;
  let loginLockedUntil = 0;

  if (loginBtn && passwordInput) {
    loginBtn.addEventListener('click', async () => {
      // ตรวจสอบ lockout ก่อนทุกครั้ง
      if (Date.now() < loginLockedUntil) {
        const remaining = Math.ceil((loginLockedUntil - Date.now()) / 1000);
        showToast(state.language === 'th'
          ? `ระบบล็อคชั่วคราว กรุณารอ ${remaining} วินาทีแล้วลองใหม่`
          : `Account locked. Please wait ${remaining} seconds.`, 'error');
        return;
      }

      const password = passwordInput.value;
      if (supabaseClient) {
        showToast(state.language === 'th' ? "กำลังเข้าสู่ระบบ..." : "Logging in...", 'info');
        try {
          const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: 'admin@grandslam.com',
            password: password
          });
          
          if (error) throw error;
          
          // Login สำเร็จ — reset counter
          loginAttempts = 0;
          state.isAdminLoggedIn = true;
          passwordInput.value = '';
          showToast(translations[state.language].toastLoginSuccess, 'success');
          
          // Fetch full admin bookings + transactions after auth is successful
          await Promise.all([
            fetchBookingsFromSupabase(true, { forceFull: true }),
            fetchTransactionsFromSupabase()
          ]);
          
          showView('admin');
          renderAdminDashboard();
        } catch (err) {
          console.error("supabaseClient login failed:", err);
          // [Fix 3] ไม่มี hardcoded password fallback — นับ attempt แล้วแจ้ง error
          loginAttempts++;
          if (loginAttempts >= MAX_LOGIN_ATTEMPTS) {
            loginLockedUntil = Date.now() + LOCKOUT_MS;
            loginAttempts = 0;
            showToast(state.language === 'th'
              ? 'พยายาม login ผิดพลาดหลายครั้งเกินไป ระบบล็อคชั่วคราว 1 นาที'
              : 'Too many failed attempts. Locked for 1 minute.', 'error');
          } else {
            showToast(state.language === 'th'
              ? `รหัสผ่านไม่ถูกต้อง (${loginAttempts}/${MAX_LOGIN_ATTEMPTS})`
              : `Incorrect password (${loginAttempts}/${MAX_LOGIN_ATTEMPTS})`, 'error');
          }
        }
      } else {
        // [Fix 3] Supabase ไม่พร้อม — ไม่มี hardcoded fallback อีกต่อไป
        showToast(state.language === 'th'
          ? 'ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาตรวจสอบการเชื่อมต่ออินเทอร์เน็ตแล้วลองใหม่'
          : 'Cannot connect to server. Please check your internet and try again.', 'error');
      }
    });

    passwordInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') loginBtn.click();
    });
  }

  const logoutBtn = document.getElementById('btnLogout');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', async () => {
      if (supabaseClient) {
        await supabaseClient.auth.signOut();
      }
      state.isAdminLoggedIn = false;
      showToast(state.language === 'th' ? 'ออกจากระบบเรียบร้อย' : 'Logged out', 'info');
      
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      document.getElementById('navBookingBtn').classList.add('active');
      showView('booking');
    });
  }
}

// ----------------------------------------------------
// Admin Dashboard Analytics & Table Managers
// ----------------------------------------------------
// Helper: Populate admin Year Filter options dynamically
function populateYearFilter() {
  const yearFilterSelect = document.getElementById('adminYearFilter');
  if (!yearFilterSelect) return;

  const currentValue = yearFilterSelect.value;
  const years = new Set();

  state.transactions.forEach(tx => {
    if (tx.date) {
      years.add(tx.date.substring(0, 4));
    }
  });

  state.bookings.forEach(b => {
    if (b.date) {
      years.add(b.date.substring(0, 4));
    }
  });

  years.add(getGregorianYear(new Date()).toString());

  const sortedYears = Array.from(years).sort((a, b) => b - a);

  let html = `<option value="" style="background: #1e293b;">${state.language === 'th' ? 'ทุกปี' : 'All Years'}</option>`;
  sortedYears.forEach(y => {
    const displayYear = state.language === 'th' ? parseInt(y) + 543 : y;
    html += `<option value="${y}" style="background: #1e293b;">${displayYear}</option>`;
  });

  yearFilterSelect.innerHTML = html;

  const currentYearStr = getGregorianYear(new Date()).toString();
  if (sortedYears.includes(currentValue)) {
    yearFilterSelect.value = currentValue;
  } else {
    yearFilterSelect.value = currentYearStr;
  }

  const bookingYearSelect = document.getElementById('bookingYearFilter');
  if (bookingYearSelect) {
    const prevVal = bookingYearSelect.value;
    bookingYearSelect.innerHTML = html;
    if (sortedYears.includes(prevVal)) {
      bookingYearSelect.value = prevVal;
    } else {
      bookingYearSelect.value = '';
    }
  }

  const slotYearSelect = document.getElementById('slotStatYearFilter');
  if (slotYearSelect) {
    const prevVal = slotYearSelect.value;
    let slotYearHtml = '';
    sortedYears.forEach(y => {
      const displayYear = state.language === 'th' ? parseInt(y) + 543 : y;
      slotYearHtml += `<option value="${y}" style="background: #1e293b;">${displayYear}</option>`;
    });
    slotYearSelect.innerHTML = slotYearHtml;
    if (sortedYears.includes(prevVal)) {
      slotYearSelect.value = prevVal;
    } else {
      slotYearSelect.value = yearFilterSelect.value || currentYearStr;
    }
    slotYearSelect.onchange = () => renderTimeSlotStats();
  }
}

// ----------------------------------------------------
// Admin Dashboard Analytics & Table Managers
// ----------------------------------------------------
function renderAdminDashboard() {
  if (!state.isAdminLoggedIn) return;

  // 0. Populate Year dropdown if not populated
  populateYearFilter();

  const monthFilter = document.getElementById('adminMonthFilter')?.value || '';
  const yearFilter = document.getElementById('adminYearFilter')?.value || '';

  // Build clean transactions list where 'Court Rental' is dynamically derived from active confirmed non-rainout bookings
  const nonCourtTransactions = state.transactions.filter(tx => tx.category !== 'Court Rental');
  const activeCourtTransactions = state.bookings
    .filter(b => b.status !== 'pending_hold' && b.status !== 'cancelled')
    .filter(b => !isBookingExcludedFromRevenue(b))
    .map(b => ({
      id: 'tx_b_' + b.id,
      date: b.date,
      type: 'income',
      category: 'Court Rental',
      amount: getEffectivePlayedFee(b),
      description: `ค่าเช่าสนาม: คุณ ${b.name || ''} (${b.slot || ''})`,
      bookingId: b.id
    }));
  const sanitizedTransactions = [...nonCourtTransactions, ...activeCourtTransactions];

  // 1. Filter Transactions for Stats and Category Doughnuts
  const filteredTxsForMetrics = sanitizedTransactions.filter(tx => {
    if (monthFilter && yearFilter) {
      return tx.date.startsWith(`${yearFilter}-${monthFilter}`);
    }
    if (monthFilter) {
      const parts = tx.date.split('-');
      return parts.length >= 2 && parts[1] === monthFilter;
    }
    if (yearFilter) {
      return tx.date.startsWith(yearFilter);
    }
    return true;
  });

  // 2. Filter Transactions for Trend Chart (Income vs Expense Monthly Trend)
  const filteredTxsForTrend = sanitizedTransactions.filter(tx => {
    if (yearFilter) {
      return tx.date.startsWith(yearFilter);
    }
    if (monthFilter) {
      const yr = yearFilter || getGregorianYear(new Date()).toString();
      return tx.date.startsWith(yr);
    }
    return true;
  });

  // Calculate Metrics Card Values
  // 1. Calculate Net Court Rental Revenue directly from confirmed active bookings (excluding rainouts & cancelled)
  const activeYear = yearFilter || getGregorianYear(new Date()).toString();
  const filteredBookingsForMetrics = state.bookings.filter(b => {
    if (b.status === 'pending_hold' || b.status === 'cancelled') return false;
    if (monthFilter && activeYear) {
      return b.date && b.date.startsWith(`${activeYear}-${monthFilter}`);
    }
    if (monthFilter) {
      const parts = (b.date || '').split('-');
      return parts.length >= 2 && parts[1] === monthFilter;
    }
    if (activeYear) {
      return b.date && b.date.startsWith(activeYear);
    }
    return true;
  });

  let courtRentalRevenue = 0;
  filteredBookingsForMetrics.forEach(b => {
    if (!isBookingExcludedFromRevenue(b)) {
      courtRentalRevenue += getEffectivePlayedFee(b);
    }
  });

  // 2. Calculate Other Incomes and Total Expenses from Transactions (excluding Court Rental to prevent trigger duplicates)
  let otherIncomeRevenue = 0;
  let totalExpense = 0;

  filteredTxsForMetrics.forEach(tx => {
    const amount = parseFloat(tx.amount) || 0;
    if (tx.type === 'income') {
      if (tx.category !== 'Court Rental') {
        otherIncomeRevenue += amount;
      }
    } else if (tx.type === 'expense') {
      totalExpense += amount;
    }
  });

  const totalRevenue = courtRentalRevenue + otherIncomeRevenue;
  const netProfit = totalRevenue - totalExpense;

  // Calculate Occupancy Rate
  let occupancyRate = 0;
  if (monthFilter) {
    const yr = yearFilter ? Number(yearFilter) : getGregorianYear(new Date());
    const month = Number(monthFilter);
    const daysInMonth = new Date(yr, month, 0).getDate();
    const totalSlotsInMonth = daysInMonth * 15;
    
    const bookingsInMonth = state.bookings.filter(b => {
      if (yearFilter) {
        return b.date.startsWith(`${yearFilter}-${monthFilter}`);
      } else {
        const parts = b.date.split('-');
        return parts.length >= 2 && parts[1] === monthFilter;
      }
    });
    occupancyRate = Math.min(100, Math.round((bookingsInMonth.length / totalSlotsInMonth) * 100));
  } else if (yearFilter) {
    const yr = Number(yearFilter);
    const isLeap = (yr % 4 === 0 && yr % 100 !== 0) || (yr % 400 === 0);
    const daysInYear = isLeap ? 366 : 365;
    const totalSlotsInYear = daysInYear * 15;
    
    const bookingsInYear = state.bookings.filter(b => b.date.startsWith(yearFilter));
    occupancyRate = Math.min(100, Math.round((bookingsInYear.length / totalSlotsInYear) * 100));
  } else {
    const today = new Date();
    const past30Days = new Date();
    past30Days.setDate(today.getDate() - 30);

    const bookingsLast30Days = state.bookings.filter(b => {
      const bDate = new Date(b.date);
      return bDate >= past30Days && bDate <= today;
    });

    occupancyRate = Math.min(100, Math.round((bookingsLast30Days.length / 450) * 100));
  }

  document.getElementById('statTotalRevenue').textContent = `${totalRevenue.toLocaleString()} ฿`;
  document.getElementById('statTotalExpense').textContent = `${totalExpense.toLocaleString()} ฿`;
  
  const profitEl = document.getElementById('statNetProfit');
  profitEl.textContent = `${netProfit.toLocaleString()} ฿`;
  if (netProfit < 0) {
    profitEl.className = 'stat-value text-red';
  } else {
    profitEl.className = 'stat-value text-green';
  }
  
  document.getElementById('statOccupancy').textContent = `${occupancyRate}%`;

  if (typeof updateDashboardCharts === 'function') {
    updateDashboardCharts(filteredTxsForTrend, filteredTxsForMetrics, state.language);
  }

  // Populate Admin Inputs
  const gasUrlInput = document.getElementById('gasUrlInput');
  if (gasUrlInput) {
    gasUrlInput.value = state.config.gasUrl || '';
  }
  const webhookSecretInput = document.getElementById('webhookSecretInput');
  if (webhookSecretInput) {
    webhookSecretInput.value = state.config.webhookSecret || '';
  }

  const notepadText = document.getElementById('adminNotepadText');
  if (notepadText && !notepadText.matches(':focus')) {
    notepadText.value = state.config.adminNotepad || '';
  }

  const noticeText = document.getElementById('customerNoticeText');
  if (noticeText && !noticeText.matches(':focus')) {
    noticeText.value = state.config.bookingNotice || '';
  }

  // Setup Admin search input handler
  const searchInput = document.getElementById('bookingSearchInput');
  if (searchInput) {
    searchInput.oninput = () => renderBookingsTable();
  }

  // Setup Admin Advance Booking Dropdown
  const advanceSelect = document.getElementById('advanceBookingMonths');
  if (advanceSelect) {
    if (state.config.advanceBookingMonths !== undefined && state.config.advanceBookingMonths !== null) {
      advanceSelect.value = String(state.config.advanceBookingMonths);
    }
    advanceSelect.onchange = async (e) => {
      const val = e.target.value;
      state.config.advanceBookingMonths = (val === '14_days_sunday' || val === '21_days_sunday') ? val : parseInt(val, 10);
      saveStateToStorage();
      
      showToast(state.language === 'th' ? "บันทึกเงื่อนไขการจองเรียบร้อยแล้ว" : "Advance booking setting updated.", 'success');
      
      if (supabaseClient) {
        saveSystemConfigToSupabase('00000000-0000-0000-0000-000000000001', 'config', val);
      }
      
      renderCalendar();
      renderTimeSlots();
    };
  }

  renderBookingsTable();
  renderLedgerTable(filteredTxsForMetrics);
  renderTimeSlotStats();
}

function renderTimeSlotStats() {
  const dayHoursEl = document.getElementById('txtDayHours');
  const nightHoursEl = document.getElementById('txtNightHours');
  const rainHoursEl = document.getElementById('txtRainHours');
  const dayPercentEl = document.getElementById('txtDayPercent');
  const nightPercentEl = document.getElementById('txtNightPercent');
  const rainPercentEl = document.getElementById('txtRainPercent');
  const dayBarEl = document.getElementById('barDayProgress');
  const nightBarEl = document.getElementById('barNightProgress');
  const rainBarEl = document.getElementById('barRainProgress');
  const tbody = document.getElementById('slotMonthlyComparisonTbody');
  const slotYearSelect = document.getElementById('slotStatYearFilter');

  if (!dayHoursEl || !tbody) return;

  const monthFilter = document.getElementById('adminMonthFilter')?.value || '';
  const mainYearFilter = document.getElementById('adminYearFilter')?.value || '';
  const activeYear = slotYearSelect?.value || mainYearFilter || getGregorianYear(new Date()).toString();

  const currentMonthStr = String(new Date().getMonth() + 1).padStart(2, '0');
  const targetMonthStr = monthFilter || currentMonthStr;

  const activeBookings = state.bookings.filter(b => b.status !== 'cancelled');

  let totalDayHours = 0;
  let totalNightHours = 0;
  let totalRainHours = 0;

  activeBookings.forEach(b => {
    if (b.date && b.date.startsWith(`${activeYear}-${targetMonthStr}`)) {
      const isRain = b.isRainout || (b.adminNotes || '').includes('[ฝนตก]') || (b.adminNotes || '').includes('[🌧️]');
      if (isRain) {
        totalRainHours += 1;
      }
      const startHour = parseInt((b.slot || '').split(' - ')[0] || '0', 10);
      if (startHour >= 8 && startHour < 16) {
        totalDayHours += 1;
      } else if (startHour >= 16 && startHour <= 23) {
        totalNightHours += 1;
      }
    }
  });

  const grandTotal = totalDayHours + totalNightHours;
  const dayPct = grandTotal > 0 ? Math.round((totalDayHours / grandTotal) * 100) : 0;
  const nightPct = grandTotal > 0 ? Math.round((totalNightHours / grandTotal) * 100) : 0;
  const rainPct = grandTotal > 0 ? Math.round((totalRainHours / grandTotal) * 100) : 0;

  dayHoursEl.textContent = totalDayHours.toLocaleString();
  nightHoursEl.textContent = totalNightHours.toLocaleString();
  if (rainHoursEl) rainHoursEl.textContent = totalRainHours.toLocaleString();

  if (dayPercentEl) dayPercentEl.textContent = `${dayPct}%`;
  if (nightPercentEl) nightPercentEl.textContent = `${nightPct}%`;
  if (rainPercentEl) rainPercentEl.textContent = `${rainPct}%`;

  if (dayBarEl) dayBarEl.style.width = `${dayPct}%`;
  if (nightBarEl) nightBarEl.style.width = `${nightPct}%`;
  if (rainBarEl) rainBarEl.style.width = `${rainPct}%`;

  const monthNamesTh = [
    "ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.",
    "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.",
    "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."
  ];
  const monthNamesEn = [
    "Jan", "Feb", "Mar", "Apr",
    "May", "Jun", "Jul", "Aug",
    "Sep", "Oct", "Nov", "Dec"
  ];

  tbody.innerHTML = '';

  for (let m = 1; m <= 12; m++) {
    const monthStr = String(m).padStart(2, '0');
    let mDayHours = 0;
    let mNightHours = 0;
    let mRainHours = 0;

    activeBookings.forEach(b => {
      if (b.date && b.date.startsWith(`${activeYear}-${monthStr}`)) {
        const isRain = b.isRainout || (b.adminNotes || '').includes('[ฝนตก]') || (b.adminNotes || '').includes('[🌧️]');
        if (isRain) {
          mRainHours += 1;
        }
        const startHour = parseInt((b.slot || '').split(' - ')[0] || '0', 10);
        if (startHour >= 8 && startHour < 16) {
          mDayHours += 1;
        } else if (startHour >= 16 && startHour <= 23) {
          mNightHours += 1;
        }
      }
    });

    const mGrossTotal = mDayHours + mNightHours;
    const mNetTotal = Math.max(0, mGrossTotal - mRainHours);
    const isSelectedMonth = targetMonthStr === monthStr;

    const row = document.createElement('tr');
    if (isSelectedMonth) {
      row.style.background = 'rgba(217, 249, 157, 0.08)';
    }

    const monthLabel = state.language === 'th' ? monthNamesTh[m - 1] : monthNamesEn[m - 1];
    const displayYear = state.language === 'th' ? parseInt(activeYear) + 543 : activeYear;

    row.innerHTML = `
      <td style="padding: 0.4rem 0.5rem;">
        <span style="font-weight: 600; color: ${isSelectedMonth ? 'var(--accent-color)' : 'var(--text-primary)'};">
          ${monthLabel} ${displayYear}
        </span>
      </td>
      <td style="color: #facc15; font-weight: 600; padding: 0.4rem 0.5rem;">${mDayHours.toLocaleString()} ชม.</td>
      <td style="color: #60a5fa; font-weight: 600; padding: 0.4rem 0.5rem;">${mNightHours.toLocaleString()} ชม.</td>
      <td style="color: #38bdf8; font-weight: 600; padding: 0.4rem 0.5rem;">${mRainHours.toLocaleString()} ชม.</td>
      <td style="font-weight: 700; padding: 0.4rem 0.5rem;">${mNetTotal.toLocaleString()} ชม.</td>
    `;

    tbody.appendChild(row);
  }

  if (tbody.children.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary); padding: 1rem;">${state.language === 'th' ? 'ไม่มีข้อมูลการจองในปีนี้' : 'No booking data for this year'}</td></tr>`;
  }
}

// ----------------------------------------------------
// Admin Forms & Handlers setup
// ----------------------------------------------------
function initAdminForms() {
  const typeSelect = document.getElementById('txType');
  if (typeSelect) {
    typeSelect.addEventListener('change', () => {
      updateCategoryDropdown();
    });
  }

  const btnSaveTx = document.getElementById('btnSaveTx');
  if (btnSaveTx) {
    btnSaveTx.addEventListener('click', async () => {
      const dateEl = document.getElementById('txDate');
      const typeEl = document.getElementById('txType');
      const catEl = document.getElementById('txCategory');
      const amountEl = document.getElementById('txAmount');
      const descEl = document.getElementById('txDesc');
      const fileInput = document.getElementById('txSlipFile');

      if (!dateEl || !typeEl || !catEl || !amountEl || !descEl) return;

      const date = dateEl.value;
      const type = typeEl.value;
      const category = catEl.value;
      const amount = parseFloat(amountEl.value) || 0;
      const desc = descEl.value.trim();
      const file = fileInput && fileInput.files ? fileInput.files[0] : null;

      if (!date) {
        showToast(translations[state.language].toastFillRequired, 'error');
        return;
      }
      if (amount <= 0) {
        showToast(state.language === 'th' ? 'กรุณาระบุจำนวนเงินที่มากกว่า 0 บาท' : 'Please enter an amount greater than 0', 'error');
        return;
      }

      // Check if file is selected for upload to Google Drive
      if (file) {
        // 1. ตรวจสอบขนาดไฟล์รูปถ่ายจากมือถือ (ไม่เกิน 15MB)
        if (file.size > 15 * 1024 * 1024) {
          showToast(state.language === 'th' ? 'ขนาดไฟล์รูปภาพห้ามเกิน 15MB' : 'Image size cannot exceed 15MB', 'error');
          return;
        }

        // 2. ตรวจสอบนามสกุลและประเภทไฟล์ (jpeg, png, jpg)
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        const fileExt = file.name.split('.').pop().toLowerCase();
        const allowedExts = ['jpeg', 'jpg', 'png'];
        if (!allowedTypes.includes(file.type) && !allowedExts.includes(fileExt)) {
          showToast(state.language === 'th' ? 'รองรับเฉพาะไฟล์รูปภาพ (jpeg, png, jpg) เท่านั้น' : 'Only image files (jpeg, png, jpg) are allowed', 'error');
          return;
        }

        if (!state.config.gasUrl) {
          showToast(state.language === 'th' ? "กรุณาตั้งค่า Google Apps Script Web App URL ก่อนแนบหลักฐาน" : "Please configure Google Apps Script Web App URL first", 'error');
          return;
        }

        showToast(state.language === 'th' ? "กำลังอัปโหลดหลักฐานการจ่ายเงิน..." : "Uploading slip...", 'info');
        
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64Data = reader.result.split(',')[1];
          try {
            const r = await sendGasRequest({
              action: "uploadLedgerSlip",
              fileData: base64Data,
              fileName: `ledger_slip_${Date.now()}_${file.name}`,
              mimeType: file.type,
              folderName: "Slip บันทึกรายรับ - รายจ่าย"
            });
            if (r && r.status === 'success' && r.fileUrl) {
              const driveUrl = r.fileUrl;
              const finalDesc = desc ? `${desc} (หลักฐาน: ${driveUrl})` : `${category} (หลักฐาน: ${driveUrl})`;
              
              const newTx = {
                id: generateUUID(),
                date: date,
                type: type,
                category: category,
                amount: amount,
                description: finalDesc
              };

              await addTransactionToSupabase(newTx);
              
              amountEl.value = '';
              descEl.value = '';
              if (fileInput) fileInput.value = '';
              
              showToast(state.language === 'th' ? "บันทึกและอัปโหลดหลักฐานสำเร็จ" : "Transaction saved and slip uploaded successfully", 'success');
              renderAdminDashboard();
            } else {
              throw new Error(r.message || "Failed to upload to Google Drive");
            }
          } catch (err) {
            console.error("Ledger file upload failed:", err);
            showToast(state.language === 'th' ? "อัปโหลดรูปภาพล้มเหลว บันทึกเฉพาะข้อมูลธุรกรรม..." : "Slip upload failed. Saving transaction data only...", 'error');
            
            const newTx = {
              id: generateUUID(),
              date: date,
              type: type,
              category: category,
              amount: amount,
              description: desc || category
            };

            await addTransactionToSupabase(newTx);
            
            amountEl.value = '';
            descEl.value = '';
            if (fileInput) fileInput.value = '';
            
            renderAdminDashboard();
          }
        };
        reader.readAsDataURL(file);
      } else {
        const newTx = {
          id: generateUUID(),
          date: date,
          type: type,
          category: category,
          amount: amount,
          description: desc || category
        };

        await addTransactionToSupabase(newTx);
        
        amountEl.value = '';
        descEl.value = '';
        
        showToast(translations[state.language].toastTxSaved, 'success');
        renderAdminDashboard();
      }
    });
  }

  const btnSaveConfig = document.getElementById('btnSaveConfig');
  if (btnSaveConfig) {
    btnSaveConfig.addEventListener('click', () => {
      const urlInput = document.getElementById('supabaseUrlInput');
      const keyInput = document.getElementById('supabaseKeyInput');
      const liffInput = document.getElementById('liffIdInput');
      if (urlInput || keyInput || liffInput) {
        if (urlInput) state.config.supabaseUrl = urlInput.value.trim();
        if (keyInput) state.config.supabaseKey = keyInput.value.trim();
        if (liffInput) state.config.liffId = liffInput.value.trim();
        saveStateToStorage();
        initSupabaseClient();
        showToast(translations[state.language].toastConfigSaved, 'success');
        // Re-init LIFF if updated
        initLiff();
      }
    });
  }

  const btnTestConfig = document.getElementById('btnTestConfig');
  if (btnTestConfig) {
    btnTestConfig.addEventListener('click', async () => {
      const url = document.getElementById('supabaseUrlInput').value.trim();
      const key = document.getElementById('supabaseKeyInput').value.trim();
      if (!url || !key) {
        showToast(state.language === 'th' ? "กรุณากรอก URL และ Key เพื่อทดสอบ" : "Please enter URL and Key to test", 'error');
        return;
      }

      showToast(state.language === 'th' ? "กำลังเชื่อมต่อ..." : "Testing connection...", 'info');

      try {
        const testClient = window.supabase.createClient(url, key);
        const { error } = await testClient.from('bookings').select('id').limit(1);
        if (error && error.code !== 'PGRST116') { // PGRST116 is just empty table error, which is fine
          throw error;
        }
        showToast(state.language === 'th' ? "การเชื่อมต่อสำเร็จ!" : "Connection successful!", 'success');
      } catch (err) {
        console.error("Test connection failed:", err);
        showToast(state.language === 'th' ? "การเชื่อมต่อล้มเหลว ตรวจสอบ URL, Key หรือ การเปิดสิทธิ์ RLS" : "Connection failed. Check URL, Key or RLS settings.", 'error');
      }
    });
  }

  const btnSaveGasConfig = document.getElementById('btnSaveGasConfig');
  if (btnSaveGasConfig) {
    btnSaveGasConfig.addEventListener('click', () => {
      const gasInput = document.getElementById('gasUrlInput');
      const secretInput = document.getElementById('webhookSecretInput');
      if (gasInput) {
        state.config.gasUrl = gasInput.value.trim();
      }
      if (secretInput) {
        state.config.webhookSecret = secretInput.value.trim();
      }
      saveStateToStorage();
      showToast(translations[state.language].toastConfigSaved, 'success');
    });
  }

  const btnSaveAdminNotepad = document.getElementById('btnSaveAdminNotepad');
  if (btnSaveAdminNotepad) {
    btnSaveAdminNotepad.addEventListener('click', async () => {
      const notepadText = document.getElementById('adminNotepadText');
      if (notepadText) {
        const textVal = notepadText.value;
        state.config.adminNotepad = textVal;
        
        // บันทึกโน้ตแอดมินลง Supabase เป็น Source of Truth โดยตรง
        if (supabaseClient) {
          const ok = await saveSystemConfigToSupabase('00000000-0000-0000-0000-000000000002', 'notepad', textVal);
          if (ok) {
            showToast(state.language === 'th' ? "บันทึกสมุดโน้ตแอดมินลง Supabase เรียบร้อยแล้ว" : "Admin notepad saved to Supabase server successfully.", 'success');
          } else {
            showToast(state.language === 'th' ? "บันทึกโน้ตลงเซิร์ฟเวอร์ล้มเหลว" : "Failed to save notepad to server", 'error');
          }
        } else {
          saveStateToStorage();
          showToast(state.language === 'th' ? "บันทึกโน้ตแอดมินเรียบร้อยแล้ว" : "Admin notepad saved successfully.", 'success');
        }
      }
    });
  }

  const btnSaveCustomerNotice = document.getElementById('customerNoticeText');
  const btnSaveCustomerNoticeBtn = document.getElementById('btnSaveCustomerNotice');
  if (btnSaveCustomerNoticeBtn) {
    btnSaveCustomerNoticeBtn.addEventListener('click', async () => {
      const noticeText = document.getElementById('customerNoticeText');
      if (noticeText) {
        const textVal = noticeText.value.trim();
        state.config.bookingNotice = textVal;
        
        // บันทึกประกาศแจ้งเตือนลง Supabase เป็น Source of Truth โดยตรง
        if (supabaseClient) {
          const ok = await saveSystemConfigToSupabase('00000000-0000-0000-0000-000000000003', 'booking_notice', textVal);
          if (ok) {
            showToast(state.language === 'th' ? "บันทึกประกาศลง Supabase เรียบร้อยแล้ว" : "Customer notice saved to Supabase server successfully.", 'success');
          } else {
            showToast(state.language === 'th' ? "บันทึกประกาศลงเซิร์ฟเวอร์ล้มเหลว" : "Failed to save notice to server", 'error');
          }
        } else {
          saveStateToStorage();
          showToast(state.language === 'th' ? "บันทึกประกาศเรียบร้อยแล้ว" : "Customer notice saved successfully.", 'success');
        }
        showSummaryPanel();
      }
    });
  }

  const btnBackupData = document.getElementById('btnBackupData');
  if (btnBackupData) {
    btnBackupData.addEventListener('click', async () => {
      // 1. Generate CSV
      let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
      
      // Bookings CSV
      csvContent += "--- Bookings ---\n";
      csvContent += "ID,Date,Time Slot,Customer,Phone,Email,Court,Coach,Fee\n";
      state.bookings.forEach(b => {
        const row = [
          b.id, b.date, b.slot, `"${b.name}"`, b.phone, b.email || '', b.court, b.requireCoach ? 'Yes' : 'No', b.fee
        ];
        csvContent += row.join(",") + "\n";
      });

      // Transactions CSV
      csvContent += "\n--- Transactions ---\n";
      csvContent += "ID,Date,Type,Category,Amount,Description\n";
      state.transactions.forEach(tx => {
        const row = [
          tx.id, tx.date, tx.type, tx.category, tx.amount, `"${tx.description.replace(/"/g, '""')}"`
        ];
        csvContent += row.join(",") + "\n";
      });

      // Download CSV locally
      const encodedUri = encodeURI(csvContent);
      const link = document.createElement("a");
      link.setAttribute("href", encodedUri);
      link.setAttribute("download", `backup_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // 2. Send to Google Sheets if URL is configured
      if (state.config.gasUrl) {
        showToast(state.language === 'th' ? "กำลังซิงก์ข้อมูลไปที่ Google Sheet..." : "Syncing data to Google Sheet...", 'info');
        try {
          const r = await sendGasRequest({
            action: "backup",
            bookings: state.bookings,
            transactions: state.transactions
          });
          
          if (r && r.status === 'success') {
            showToast(state.language === 'th' ? "ซิงก์ข้อมูลไปที่ Google Sheet สำเร็จ" : "Synced to Google Sheet successfully", 'success');
          } else {
            throw new Error(r ? r.message : "Sync failed");
          }
        } catch (error) {
          console.error("Backup to GAS failed:", error);
          showToast(state.language === 'th' ? "การซิงก์ข้อมูลล้มเหลว กรุณาตรวจสอบ URL หรือสิทธิ์การเข้าถึง" : "Sync failed. Check URL and permissions.", 'error');
        }
      } else {
        showToast(state.language === 'th' ? "ดาวน์โหลดไฟล์ CSV เรียบร้อยแล้ว" : "CSV downloaded successfully.", 'success');
      }
    });
  }
  
  const btnRefreshAdminLogs = document.getElementById('btnRefreshAdminLogs');
  if (btnRefreshAdminLogs) {
    btnRefreshAdminLogs.addEventListener('click', () => {
      fetchAdminLogsFromGas();
    });
  }

  // โหลดประวัติแอดมินมาแสดงผลด้วย
  fetchAdminLogsFromGas();
}

function renderBookingsTable() {
  const tbody = document.getElementById('bookingsTableBody');
  if (!tbody) return;

  // Protect active user typing: If user is currently focused inside the bookings table (e.g. editing notes), skip re-rendering to prevent focus loss & premature auto-save.
  if (tbody.contains(document.activeElement)) {
    return;
  }

  tbody.innerHTML = '';

  // Get Admin filters
  const monthFilter = document.getElementById('bookingMonthFilter')?.value || '';
  const yearFilter = document.getElementById('bookingYearFilter')?.value || '';

  // Filter bookings first (exclude temporary pending_hold entries)
  let filteredBookings = state.bookings.filter(b => b.status !== 'pending_hold');
  if (monthFilter && yearFilter) {
    filteredBookings = filteredBookings.filter(b => b.date.startsWith(`${yearFilter}-${monthFilter}`));
  } else if (monthFilter) {
    filteredBookings = filteredBookings.filter(b => {
      const parts = b.date.split('-');
      return parts.length >= 2 && parts[1] === monthFilter;
    });
  } else if (yearFilter) {
    filteredBookings = filteredBookings.filter(b => b.date.startsWith(yearFilter));
  }

  // Sort bookings: newest bookings first
  filteredBookings.sort((a, b) => parseBookingDateTime(b.date, b.slot) - parseBookingDateTime(a.date, a.slot));

  // Get Admin Search query
  const query = document.getElementById('bookingSearchInput')?.value.toLowerCase().trim() || '';
  
  // Filter bookings by customer name, email, phone number, invoice/receipt, customer notes, or admin notes
  if (query !== '') {
    const cleanQueryPhone = query.replace(/[^0-9]/g, '');
    filteredBookings = filteredBookings.filter(b => {
      const nameMatch = (b.name || '').toLowerCase().includes(query);
      const emailMatch = (b.email || '').toLowerCase().includes(query);
      const cleanPhone = (b.phone || '').toString().replace(/[^0-9]/g, '');
      const phoneMatch = cleanQueryPhone !== '' && cleanPhone.includes(cleanQueryPhone);
      const rawPhoneMatch = (b.phone || '').toString().toLowerCase().includes(query);
      const notesMatch = (b.adminNotes || '').toLowerCase().includes(query);
      const custNotesMatch = (b.customerNotes || '').toLowerCase().includes(query);
      const invoiceMatch = (b.invoiceNo || '').toLowerCase().includes(query);
      const receiptMatch = (b.receiptNo || '').toLowerCase().includes(query);
      return nameMatch || emailMatch || phoneMatch || rawPhoneMatch || notesMatch || custNotesMatch || invoiceMatch || receiptMatch;
    });
  }

  if (filteredBookings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-state"><i class="fa-regular fa-calendar-xmark"></i>${state.language === 'th' ? 'ไม่พบรายการจองสนามที่ค้นหา' : 'No matching bookings found'}</td></tr>`;
    return;
  }

  filteredBookings.forEach(booking => {
    const row = document.createElement('tr');
    
    const dOpt = { day: 'numeric', month: 'short', year: 'numeric' };
    const formattedDate = parseLocalDate(booking.date).toLocaleDateString(state.language === 'th' ? 'th-TH' : 'en-US', dOpt);

    const coachBadgeText = booking.requireCoach ? 
      translations[state.language].txtNeedCoach : translations[state.language].txtNoCoach;
    const coachBadgeClass = booking.requireCoach ? 'badge coach' : 'badge no-coach';

    // Check if booking has already passed
    const rawEndTime = ((booking.slot || '').split(' - ')[1] || '00:00').trim();
    const endParts = rawEndTime.split(':').map(Number);
    const endHH = String(isNaN(endParts[0]) ? 0 : endParts[0]).padStart(2, '0');
    const endMM = String(isNaN(endParts[1]) ? 0 : endParts[1]).padStart(2, '0');
    const cleanDate = (booking.date || '').split('T')[0];
    const bookingEndDateTime = new Date(`${cleanDate}T${endHH}:${endMM}:00`);
    const isPast = bookingEndDateTime < new Date();

    const isRainout = booking.isRainout || (booking.adminNotes || '').includes('[ฝนตก]');
    const isSuspended = booking.isSuspended || (booking.adminNotes || '').includes('[งดให้บริการ]');

    let actionCellHTML = '';
    if (isRainout) {
      actionCellHTML = `
        <span class="badge" style="background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.3); padding: 0.35rem 0.65rem; border-radius: 6px; font-weight: 600; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 0.25rem;">
          <i class="fa-solid fa-cloud-rain"></i> ${state.language === 'th' ? 'ฝนตก (หักรายได้แล้ว)' : 'Rainout (-Fee)'}
        </span>
        <button class="btn-undo-rainout" data-undo-id="${booking.id}" title="${state.language === 'th' ? 'ยกเลิกสถานะฝนตก (คืนค่ารายได้)' : 'Undo Rainout'}" style="background: none; border: none; color: var(--text-secondary); cursor: pointer; padding: 2px 4px; font-size: 0.85rem; display: inline-flex; align-items: center; transition: color 0.2s;">
          <i class="fa-solid fa-rotate-left"></i>
        </button>
      `;
    } else if (isSuspended) {
      actionCellHTML = `
        <span class="badge" style="background: rgba(245, 158, 11, 0.15); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.35); padding: 0.35rem 0.65rem; border-radius: 6px; font-weight: 600; font-size: 0.8rem; display: inline-flex; align-items: center; gap: 0.25rem;">
          <i class="fa-solid fa-ban"></i> ${state.language === 'th' ? 'งดให้บริการ (หักรายได้แล้ว)' : 'Closed (-Fee)'}
        </span>
        <button class="btn-undo-suspended" data-undo-suspended-id="${booking.id}" title="${state.language === 'th' ? 'ยกเลิกสถานะงดให้บริการ (คืนค่ารายได้)' : 'Undo Closed Status'}" style="background: none; border: none; color: var(--text-secondary); cursor: pointer; padding: 2px 4px; font-size: 0.85rem; display: inline-flex; align-items: center; transition: color 0.2s;">
          <i class="fa-solid fa-rotate-left"></i>
        </button>
      `;
    } else {
      const normalButtons = isPast ? `
        <span class="badge" style="background: rgba(0, 230, 118, 0.15); color: #00e676; border: 1px solid rgba(0, 230, 118, 0.3); padding: 0.28rem 0.55rem; border-radius: 6px; font-weight: 600; font-size: 0.75rem; display: inline-flex; align-items: center; gap: 0.25rem; white-space: nowrap;">
          <i class="fa-solid fa-circle-check"></i> ${state.language === 'th' ? 'สำเร็จ' : 'Completed'}
        </span>
      ` : `
        <button class="btn-reschedule" style="padding: 0.28rem 0.48rem; font-size: 0.74rem; background: var(--accent-color); color: #000; border: none; border-radius: 6px; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 0.22rem; white-space: nowrap; transition: opacity 0.2s;">
          <i class="fa-regular fa-clock"></i> ${state.language === 'th' ? 'เลื่อนเวลา' : 'Reschedule'}
        </button>
        <button class="btn-danger-sm" data-cancel-id="${booking.id}" style="padding: 0.28rem 0.48rem; font-size: 0.74rem; display: inline-flex; align-items: center; gap: 0.22rem; white-space: nowrap;">
          <i class="fa-regular fa-trash-can"></i> ${translations[state.language].btnCancelBooking}
        </button>
      `;

      actionCellHTML = `
        ${normalButtons}
        <button class="btn-rainout-sm" data-rain-id="${booking.id}" style="padding: 0.28rem 0.48rem; font-size: 0.74rem; background: rgba(59, 130, 246, 0.15); color: #60a5fa; border: 1px solid rgba(59, 130, 246, 0.35); border-radius: 6px; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 0.22rem; white-space: nowrap; transition: all 0.2s;" title="${state.language === 'th' ? 'ระบุว่าฝนตกเพื่อหักลบรายได้' : 'Mark as Rainout'}">
          <i class="fa-solid fa-cloud-rain"></i> ${state.language === 'th' ? 'ฝนตก' : 'Rainout'}
        </button>
        <button class="btn-suspended-sm" data-suspended-id="${booking.id}" style="padding: 0.28rem 0.48rem; font-size: 0.74rem; background: rgba(245, 158, 11, 0.15); color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.35); border-radius: 6px; cursor: pointer; font-weight: 600; display: inline-flex; align-items: center; gap: 0.22rem; white-space: nowrap; transition: all 0.2s;" title="${state.language === 'th' ? 'ระบุว่างดให้บริการเพื่อหักลบรายได้' : 'Mark as Closed / Suspended'}">
          <i class="fa-solid fa-ban"></i> ${state.language === 'th' ? 'งดให้บริการ' : 'Closed'}
        </button>
      `;
    }

    row.innerHTML = `
      <td style="font-weight: 500;">${escapeHTML(formattedDate)}</td>
      <td class="text-accent" style="font-weight: 600; white-space: nowrap;">${escapeHTML(booking.slot)}</td>
      <td>
        <div style="font-weight: 600; color: var(--text-primary); display: flex; align-items: center; gap: 0.35rem;">
          <span>${escapeHTML(booking.name)}</span>
          <button class="btn-edit-cust-info" style="background: none; border: none; color: var(--text-secondary); cursor: pointer; padding: 2px 4px; font-size: 0.85rem; display: inline-flex; align-items: center; transition: color 0.2s;" title="${state.language === 'th' ? 'แก้ไขข้อมูลลูกค้า' : 'Edit Customer Info'}">
            <i class="fa-regular fa-pen-to-square"></i>
          </button>
        </div>
        <div style="font-size: 0.75rem; color: var(--text-secondary);">${escapeHTML(booking.email || '')}</div>
      </td>
      <td>${escapeHTML(booking.phone || '-')}</td>
      <td>
        <span class="${coachBadgeClass} clickable-coach-badge" 
              data-booking-id="${escapeHTML(booking.id)}" 
              style="cursor: pointer; user-select: none; transition: opacity 0.2s;" 
              title="${state.language === 'th' ? 'คลิกเพื่อเปลี่ยนสถานะโค้ช' : 'Click to toggle coach status'}">
          ${coachBadgeText}
        </span>
      </td>
      <td style="font-weight: 600; white-space: nowrap;">
        <div style="display: flex; align-items: center; gap: 0.35rem;">
          <span>${(parseFloat(booking.fee) || 0).toLocaleString()} ฿</span>
          <button class="btn-edit-fee" data-booking-id="${escapeHTML(booking.id)}" style="background: none; border: none; color: var(--accent-color); cursor: pointer; padding: 2px 4px; font-size: 0.85rem; display: inline-flex; align-items: center; transition: transform 0.2s;" title="${state.language === 'th' ? 'แก้ไขราคาค่าบริการ (Edit Fee)' : 'Edit Booking Fee'}">
            <i class="fa-solid fa-pen-to-square"></i>
          </button>
        </div>
      </td>
      <td>
        <input type="text" class="form-control customer-booking-note text-accent" 
               data-booking-id="${escapeHTML(booking.id)}" 
               value="${escapeHTML(booking.customerNotes || '')}" 
               style="width: 115px; font-size: 0.82rem; padding: 0.25rem 0.45rem; background: rgba(0,0,0,0.1); border: 1px dashed var(--panel-border); border-radius: 4px; color: var(--accent-color);" 
               placeholder="ไม่มีโน้ต"
               title="${escapeHTML(booking.customerNotes || 'ไม่มีโน้ตจากลูกค้า')}">
      </td>
      <td>
        <input type="text" class="form-control admin-booking-note" 
               data-booking-id="${escapeHTML(booking.id)}" 
               value="${escapeHTML(booking.adminNotes || '')}" 
               style="width: 115px; font-size: 0.82rem; padding: 0.25rem 0.45rem; background: rgba(0,0,0,0.1); border: 1px dashed var(--panel-border); border-radius: 4px; color: var(--text-primary);" 
               placeholder="จดโน้ต...">
      </td>
      <td style="vertical-align: middle;">
        <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; align-items: center; min-width: 175px; max-width: 195px;">
          ${actionCellHTML}
        </div>
      </td>
    `;

    const cancelBtn = row.querySelector('.btn-danger-sm');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        const confirmMsg = translations[state.language].confirmCancelBookingPrompt;
        if (confirm(confirmMsg)) {
          cancelBooking(booking.id);
        }
      });
    }

    const rescheduleBtn = row.querySelector('.btn-reschedule');
    if (rescheduleBtn) {
      rescheduleBtn.addEventListener('click', () => {
        openRescheduleModal(booking);
      });
    }

    const rainoutBtn = row.querySelector('.btn-rainout-sm');
    if (rainoutBtn) {
      rainoutBtn.addEventListener('click', () => {
        markBookingAsRainout(booking.id);
      });
    }

    const undoRainoutBtn = row.querySelector('.btn-undo-rainout');
    if (undoRainoutBtn) {
      undoRainoutBtn.addEventListener('click', () => {
        undoBookingRainout(booking.id);
      });
    }

    const suspendedBtn = row.querySelector('.btn-suspended-sm');
    if (suspendedBtn) {
      suspendedBtn.addEventListener('click', () => {
        markBookingAsSuspended(booking.id);
      });
    }

    const undoSuspendedBtn = row.querySelector('.btn-undo-suspended');
    if (undoSuspendedBtn) {
      undoSuspendedBtn.addEventListener('click', () => {
        undoBookingSuspended(booking.id);
      });
    }

    const editCustBtn = row.querySelector('.btn-edit-cust-info');
    if (editCustBtn) {
      editCustBtn.addEventListener('click', () => {
        openEditBookingModal(booking);
      });
    }

    const editFeeBtn = row.querySelector('.btn-edit-fee');
    if (editFeeBtn) {
      editFeeBtn.addEventListener('click', () => {
        openEditFeeModal(booking);
      });
    }

    const coachBadge = row.querySelector('.clickable-coach-badge');
    if (coachBadge) {
      coachBadge.addEventListener('click', () => {
        const confirmMsg = state.language === 'th'
          ? `ต้องการเปลี่ยนสถานะของ โค้ช เป็น "${booking.requireCoach ? 'ไม่รับโค้ช' : 'รับโค้ช'}" ใช่หรือไม่?`
          : `Do you want to change coach status to "${booking.requireCoach ? 'No Coach' : 'Need Coach'}"?`;
        if (confirm(confirmMsg)) {
          toggleCoachStatus(booking.id);
        }
      });
    }

    const custNoteInput = row.querySelector('.customer-booking-note');
    if (custNoteInput) {
      custNoteInput.addEventListener('change', async (e) => {
        const newCustNote = e.target.value.trim();
        const bId = e.target.getAttribute('data-booking-id');
        
        showToast(state.language === 'th' ? "กำลังบันทึกโน้ตลูกค้า..." : "Saving customer note...", 'info');
        await updateCustomerNoteInSupabase(bId, newCustNote);
        showToast(state.language === 'th' ? "บันทึกโน้ตลูกค้าเรียบร้อย" : "Customer note saved successfully", 'success');
      });
    }

    const noteInput = row.querySelector('.admin-booking-note');
    if (noteInput) {
      noteInput.addEventListener('change', async (e) => {
        const newNote = e.target.value.trim();
        const bId = e.target.getAttribute('data-booking-id');
        
        showToast(state.language === 'th' ? "กำลังบันทึกโน้ต..." : "Saving note...", 'info');
        await updateBookingNoteInSupabase(bId, newNote);
        showToast(state.language === 'th' ? "บันทึกโน้ตเรียบร้อย" : "Note saved successfully", 'success');
      });
    }

    tbody.appendChild(row);
  });
}

function formatDescriptionWithLinks(desc) {
  if (!desc) return '';
  const urlRegex = /(https?:\/\/[^\s\)]+)/g;
  const str = String(desc);
  let out = '';
  let lastIdx = 0;
  let match;
  while ((match = urlRegex.exec(str)) !== null) {
    out += escapeHTML(str.slice(lastIdx, match.index));
    const safeUrl = escapeHTML(match[1]);
    out += `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer" style="color: #a3e635; text-decoration: underline; font-weight: 600;"><i class="fa-solid fa-file-arrow-up"></i> ${state.language === 'th' ? 'ดูหลักฐาน' : 'View Slip'}</a>`;
    lastIdx = urlRegex.lastIndex;
  }
  out += escapeHTML(str.slice(lastIdx));
  return out;
}

let currentFilteredLedgerTxs = [];

function populateTxYearFilter() {
  const select = document.getElementById('txYearFilter');
  if (!select || select.children.length > 1) return;
  const years = new Set();
  state.transactions.forEach(tx => {
    if (tx.date) {
      const y = tx.date.split('-')[0];
      if (y && y.length === 4) years.add(y);
    }
  });
  years.add(String(new Date().getFullYear()));
  const sortedYears = Array.from(years).sort().reverse();
  sortedYears.forEach(y => {
    const opt = document.createElement('option');
    opt.value = y;
    opt.textContent = `${y} (พ.ศ. ${parseInt(y, 10) + 543})`;
    opt.style.background = '#1e293b';
    select.appendChild(opt);
  });
}

function getCombinedTransactions() {
  const nonCourtTransactions = state.transactions.filter(tx => tx.category !== 'Court Rental');
  const activeCourtTransactions = state.bookings
    .filter(b => b.status !== 'pending_hold' && b.status !== 'cancelled')
    .filter(b => !isBookingExcludedFromRevenue(b))
    .map(b => ({
      id: 'tx_b_' + b.id,
      date: b.date,
      type: 'income',
      category: 'Court Rental',
      amount: getEffectivePlayedFee(b),
      description: `ค่าเช่าสนาม: คุณ ${b.name || ''} (${b.slot || ''})`,
      bookingId: b.id
    }));
  return [...nonCourtTransactions, ...activeCourtTransactions];
}

function renderLedgerTable(filteredTxs) {
  const tbody = document.getElementById('ledgerTableBody');
  if (!tbody) return;

  populateTxYearFilter();

  tbody.innerHTML = '';

  let txsSource = filteredTxs || getCombinedTransactions();

  // Local table filters (Search, Type, Year, Month)
  const searchVal = (document.getElementById('txSearchInput')?.value || '').toLowerCase().trim();
  const typeVal = document.getElementById('txTypeFilter')?.value || '';
  const yearVal = document.getElementById('txYearFilter')?.value || '';
  const monthVal = document.getElementById('txMonthFilter')?.value || '';

  if (searchVal || typeVal || yearVal || monthVal) {
    txsSource = txsSource.filter(tx => {
      if (typeVal && tx.type !== typeVal) return false;
      if (yearVal && !tx.date.startsWith(yearVal)) return false;
      if (monthVal) {
        const parts = tx.date.split('-');
        if (parts.length >= 2 && parts[1] !== monthVal) return false;
      }
      if (searchVal) {
        const currentDict = translations[state.language] || {};
        let labelCat = tx.category || '';
        if (tx.category === 'Court Rental') labelCat = currentDict.txtCourtRentalCat || 'ค่าเช่าสนาม';
        else if (tx.category === 'Venue Rental') labelCat = currentDict.txtVenueRentalCat || 'ค่าเช่าสถานที่';
        else if (tx.category === 'Coach Fee') labelCat = currentDict.txtCoachFeeCat || 'ค่าโค้ช';
        else if (tx.category === 'Equipment Shop') labelCat = currentDict.txtEquipmentShopCat || 'ขายอุปกรณ์กีฬา';
        else if (tx.category === 'Cafe / Snacks') labelCat = currentDict.txtCafeCat || 'คาเฟ่';
        else if (tx.category === 'Utilities (Electricity/Water)') labelCat = currentDict.txtUtilitiesCat || 'ค่าน้ำค่าไฟ';
        else if (tx.category === 'Maintenance') labelCat = currentDict.txtMaintenanceCat || 'ค่าซ่อมบำรุงรักษา';
        else if (tx.category === 'Staff Salaries') labelCat = currentDict.txtSalariesCat || 'เงินเดือนพนักงาน';
        else if (tx.category === 'Coach Payout') labelCat = currentDict.txtCoachPayoutCat || 'ค่าโค้ช';
        else if (tx.category === 'Equipment Purchase') labelCat = currentDict.txtEquipmentPurchaseCat || 'จัดซื้ออุปกรณ์';
        else if (tx.category === 'Other Income') labelCat = currentDict.txtOtherIncomeCat || 'รายรับอื่นๆ';
        else if (tx.category === 'Other Expense') labelCat = currentDict.txtOtherExpenseCat || 'รายจ่ายอื่นๆ';

        const typeThai = tx.type === 'income' ? 'รายรับ' : 'รายจ่าย';
        const typeEng = tx.type === 'income' ? 'income revenue' : 'expense';

        const cat = (tx.category || '').toLowerCase();
        const catTranslated = labelCat.toLowerCase();
        const desc = (tx.description || '').toLowerCase();
        const amt = String(tx.amount || '');
        const date = (tx.date || '').toLowerCase();

        const match = cat.includes(searchVal) ||
                      catTranslated.includes(searchVal) ||
                      typeThai.includes(searchVal) ||
                      typeEng.includes(searchVal) ||
                      desc.includes(searchVal) ||
                      amt.includes(searchVal) ||
                      date.includes(searchVal);

        if (!match) {
          return false;
        }
      }
      return true;
    });
  }

  // Reverse before sorting to keep newly added items for the same date at the top
  const sortedTxs = [...txsSource].reverse().sort((a, b) => parseLocalDate(b.date) - parseLocalDate(a.date));
  currentFilteredLedgerTxs = sortedTxs;

  // Update badge count
  const badge = document.getElementById('txCountBadge');
  if (badge) {
    badge.textContent = `${sortedTxs.length} รายการ`;
  }

  if (sortedTxs.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" class="empty-state"><i class="fa-solid fa-receipt"></i>${state.language === 'th' ? 'ไม่มีรายการประวัติการเงิน' : 'No transactions recorded'}</td></tr>`;
    return;
  }

  // Scroll table container to top to show newly added row immediately
  const tableContainer = tbody.closest('.table-responsive') || tbody.parentElement;
  if (tableContainer) {
    tableContainer.scrollTop = 0;
  }

  // If filtered, show up to 300 items; otherwise top 50
  const isFiltered = Boolean(searchVal || typeVal || yearVal || monthVal);
  const limitedTxs = isFiltered ? sortedTxs.slice(0, 300) : sortedTxs.slice(0, 50);

  limitedTxs.forEach(tx => {
    const row = document.createElement('tr');

    const typeBadge = tx.type === 'income' ? 
      `<span class="badge income">${translations[state.language].optIncome}</span>` : 
      `<span class="badge expense">${translations[state.language].optExpense}</span>`;
    
    let labelCat = tx.category;
    const currentDict = translations[state.language];
    if (tx.category === 'Court Rental') labelCat = currentDict.txtCourtRentalCat;
    else if (tx.category === 'Venue Rental') labelCat = currentDict.txtVenueRentalCat;
    else if (tx.category === 'Coach Fee') labelCat = currentDict.txtCoachFeeCat;
    else if (tx.category === 'Equipment Shop') labelCat = currentDict.txtEquipmentShopCat;
    else if (tx.category === 'Cafe / Snacks') labelCat = currentDict.txtCafeCat;
    else if (tx.category === 'Utilities (Electricity/Water)') labelCat = currentDict.txtUtilitiesCat;
    else if (tx.category === 'Maintenance') labelCat = currentDict.txtMaintenanceCat;
    else if (tx.category === 'Staff Salaries') labelCat = currentDict.txtSalariesCat;
    else if (tx.category === 'Coach Payout') labelCat = currentDict.txtCoachPayoutCat;
    else if (tx.category === 'Equipment Purchase') labelCat = currentDict.txtEquipmentPurchaseCat;
    else if (tx.category === 'Other Income') labelCat = currentDict.txtOtherIncomeCat;
    else if (tx.category === 'Other Expense') labelCat = currentDict.txtOtherExpenseCat;

    const dOpt = { day: 'numeric', month: 'short', year: 'numeric' };
    const formattedDate = parseLocalDate(tx.date).toLocaleDateString(state.language === 'th' ? 'th-TH' : 'en-US', dOpt);
    
    const amountVal = parseFloat(tx.amount) || 0;
    const amountColor = tx.type === 'income' ? 'text-green' : 'text-red';
    const amountPrefix = tx.type === 'income' ? '+' : '-';

    row.innerHTML = `
      <td>${formattedDate}</td>
      <td>${typeBadge}</td>
      <td style="font-weight: 500;">${labelCat}</td>
      <td class="${amountColor}" style="font-weight: 600;">${amountPrefix}${amountVal.toLocaleString()} ฿</td>
      <td style="font-size: 0.85rem; color: var(--text-secondary); max-width: 220px; overflow: hidden; text-overflow: ellipsis;">${formatDescriptionWithLinks(tx.description)}</td>
      <td>
        <button class="btn-danger-sm" data-tx-id="${tx.id}"><i class="fa-solid fa-xmark"></i></button>
      </td>
    `;

    row.querySelector('.btn-danger-sm').addEventListener('click', () => {
      const confirmMsg = translations[state.language].confirmDeleteTxPrompt;
      if (confirm(confirmMsg)) {
        deleteTransaction(tx.id);
      }
    });

    tbody.appendChild(row);
  });
}

function exportLedgerToCsv() {
  const txsToExport = (currentFilteredLedgerTxs && currentFilteredLedgerTxs.length > 0) ? currentFilteredLedgerTxs : getCombinedTransactions();
  if (!txsToExport || txsToExport.length === 0) {
    showToast(state.language === 'th' ? "ไม่มีรายการข้อมูลสำหรับส่งออก" : "No transactions to export", 'warning');
    return;
  }

  const sorted = [...txsToExport].sort((a, b) => parseLocalDate(b.date) - parseLocalDate(a.date));
  let csvContent = "\uFEFF"; // UTF-8 BOM for Thai Excel
  csvContent += "วันที่ (Date),ประเภท (Type),หมวดหมู่ (Category),จำนวนเงิน (THB),รายละเอียด (Description),หลักฐาน (Slip URL)\n";

  sorted.forEach(tx => {
    const typeLabel = tx.type === 'income' ? 'รายรับ' : 'รายจ่าย';
    const amountVal = parseFloat(tx.amount) || 0;
    const cleanDesc = (tx.description || '').replace(/"/g, '""');
    const cleanCat = (tx.category || '').replace(/"/g, '""');
    const urlMatch = (tx.description || '').match(/(https?:\/\/[^\s\)]+)/);
    const slipUrl = urlMatch ? urlMatch[0] : '';

    csvContent += `"${tx.date}","${typeLabel}","${cleanCat}",${amountVal},"${cleanDesc}","${slipUrl}"\n`;
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const monthVal = document.getElementById('txMonthFilter')?.value || '';
  const yearVal = document.getElementById('txYearFilter')?.value || '';
  let filename = "TheGrandSlam_Transactions";
  if (yearVal) filename += `_${yearVal}`;
  if (monthVal) filename += `-${monthVal}`;
  filename += ".csv";

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  showToast(state.language === 'th' ? "ดาวน์โหลดไฟล์ CSV รายรับ-รายจ่ายสำเร็จ" : "Transactions exported to CSV successfully", 'success');
}

async function syncTransactionsToGoogleSheets() {
  if (!state.config.gasUrl) {
    showToast(state.language === 'th' ? "กรุณาระบุ Google Apps Script Web App URL ในระบบก่อน" : "GAS URL not configured", 'error');
    return;
  }

  showToast(state.language === 'th' ? "กำลังซิงค์รายรับ-รายจ่ายเข้า Google Sheets..." : "Syncing transactions to Google Sheets...", 'info');

  try {
    const payload = {
      action: "backup",
      bookings: state.bookings,
      transactions: state.transactions
    };
    const res = await sendGasRequest(payload);
    if (res && res.status === 'success') {
      showToast(state.language === 'th' ? "ซิงค์รายรับ-รายจ่ายเข้า Google Sheet เรียบร้อยแล้ว!" : "Transactions synced to Google Sheet successfully!", 'success');
    } else {
      throw new Error(res?.message || "Sync failed");
    }
  } catch (err) {
    console.error("Failed to sync transactions to GAS:", err);
    showToast(state.language === 'th' ? "ซิงค์เข้า Google Sheet ล้มเหลว: " + err.message : "Sync failed: " + err.message, 'error');
  }
}

async function cancelBooking(bookingId) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (booking && state.config.gasUrl) {
    // Notify Apps Script to delete calendar event and sheet row
    try {
      await sendGasRequest({
        action: "cancelBooking",
        name: booking.name,
        date: booking.date,
        slot: booking.slot,
        court: booking.court || "Main Court",
        calendarEventId: booking.calendarEventId || booking.calendar_event_id || ""
      });
    } catch (err) {
      console.error("GAS booking cancellation trigger failed:", err);
    }
  }

  if (supabaseClient) {
    try {
      // Update status to 'cancelled' in supabaseClient.
      // This will trigger 'trigger_after_booking_update' to delete associated transactions.
      const { error } = await supabaseClient
        .from('bookings')
        .update({ status: 'cancelled' })
        .eq('id', bookingId);

      if (error) throw error;
      
      state.bookings = state.bookings.filter(b => b.id !== bookingId);
      state.transactions = state.transactions.filter(tx => tx.bookingId !== bookingId);
      saveStateToStorage();
      
      showToast(translations[state.language].toastBookingCancelled, 'success');
    } catch (error) {
      console.error("Failed to cancel booking in Supabase:", error);
      showToast(state.language === 'th' ? "ยกเลิกการจองในเซิร์ฟเวอร์ล้มเหลว" : "Failed to cancel booking on server", 'error');
      return;
    }
  } else {
    state.bookings = state.bookings.filter(b => b.id !== bookingId);
    state.transactions = state.transactions.filter(tx => tx.id !== 'tx_b_' + bookingId);
    saveStateToStorage();
    showToast(translations[state.language].toastBookingCancelled, 'success');
  }

  // บันทึกประวัติการยกเลิกจองลง Log
  logAdminActionToGas(
    "ยกเลิกการจอง (Cancel)", 
    booking.name, 
    booking.phone || "-", 
    `ยกเลิกการจองวันที่ ${booking.date} (${booking.slot})`
  );

  renderCalendar();
  renderTimeSlots();
  renderAdminDashboard();
}

/**
 * Shared helper for marking/undoing revenue-excluding booking tags ([ฝนตก], [งดให้บริการ])
 * without affecting court slot reservation status.
 */
async function setBookingExclusionStatus(bookingId, { tag, stateFlag, confirmMsg, logAction, logDetails, successMsg, failMsg, isUndo }) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  if (!confirm(confirmMsg)) return;

  try {
    showToast(
      state.language === 'th'
        ? (isUndo ? "กำลังคืนค่ารายได้..." : "กำลังปรับปรุงข้อมูล...")
        : (isUndo ? "Restoring revenue..." : "Updating..."),
      'info'
    );

    if (isUndo) {
      const courtTx = {
        id: 'tx_b_' + booking.id,
        date: booking.date,
        type: 'income',
        category: 'Court Rental',
        amount: booking.fee,
        description: `ค่าเช่าสนาม: คุณ ${booking.name} (${booking.slot}) [Receipt: ${booking.receiptNo || 'N/A'}]` + (booking.requireCoach ? ' (+โค้ช)' : ''),
        bookingId: booking.id
      };
      await addTransactionToSupabase(courtTx);

      booking[stateFlag] = false;
      if (booking.adminNotes) {
        const escapedTag = tag.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        booking.adminNotes = booking.adminNotes.replace(new RegExp(escapedTag + '\\s*', 'g'), '').trim();
        if (supabaseClient) {
          await updateBookingNoteInSupabase(booking.id, booking.adminNotes);
        }
      }
    } else {
      if (supabaseClient) {
        const { error: txErr } = await supabaseClient
          .from('transactions')
          .delete()
          .eq('booking_id', bookingId);
        if (txErr) console.warn("Error deleting transaction for status tag:", txErr);
      }

      state.transactions = state.transactions.filter(tx => tx.bookingId !== bookingId && tx.id !== 'tx_b_' + bookingId);

      booking[stateFlag] = true;
      if (!booking.adminNotes) {
        booking.adminNotes = tag;
      } else if (!booking.adminNotes.includes(tag)) {
        booking.adminNotes = `${tag} ${booking.adminNotes}`;
      }

      if (supabaseClient) {
        await updateBookingNoteInSupabase(booking.id, booking.adminNotes);
      }
    }

    if (logAction) {
      logAdminActionToGas(logAction, booking.name, booking.phone || "-", logDetails);
    }

    saveStateToStorage();
    showToast(successMsg, 'success');
    renderAdminDashboard();
  } catch (err) {
    console.error("Failed to update booking exclusion status:", err);
    showToast(failMsg, 'error');
  }
}

async function markBookingAsRainout(bookingId) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  await setBookingExclusionStatus(bookingId, {
    tag: '[ฝนตก]',
    stateFlag: 'isRainout',
    isUndo: false,
    confirmMsg: state.language === 'th'
      ? `ยืนยันระบุรายการจองของ '${booking.name}' เวลา [${booking.slot}] เป็น 'ฝนตก'?\n\n(ระบบจะทำการหักลบรายได้จำนวน ${booking.fee.toLocaleString()} บาท ออกจาก Dashboard อัตโนมัติ โดยยังคงบันทึกคิวบนปฏิทินไว้ตามเดิม)`
      : `Mark booking for '${booking.name}' [${booking.slot}] as 'Rainout'?\n\n(This will deduct ${booking.fee} ฿ from revenue metrics while keeping the slot reserved on the calendar).`,
    logAction: "ระบุฝนตก (Rainout)",
    logDetails: `ระบุฝนตกวันที่ ${booking.date} (${booking.slot}) หักรายได้ ${booking.fee} ฿`,
    successMsg: state.language === 'th' ? "ระบุรายการเป็น 'ฝนตก' และหักลบรายได้เรียบร้อยแล้ว" : "Marked as Rainout and deducted revenue successfully",
    failMsg: state.language === 'th' ? "ไม่สามารถปรับสถานะฝนตกได้" : "Failed to mark as rainout"
  });
}

async function undoBookingRainout(bookingId) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  await setBookingExclusionStatus(bookingId, {
    tag: '[ฝนตก]',
    stateFlag: 'isRainout',
    isUndo: true,
    confirmMsg: state.language === 'th'
      ? `คุณต้องการยกเลิกสถานะ 'ฝนตก' ของคุณ '${booking.name}' และคืนค่ารายได้ (${booking.fee.toLocaleString()} บาท) เข้าสู่ Dashboard ใช่หรือไม่?`
      : `Undo Rainout for '${booking.name}' and restore ${booking.fee} ฿ revenue?`,
    logAction: "ยกเลิกสถานะฝนตก (Undo Rainout)",
    logDetails: `ยกเลิกสถานะฝนตกวันที่ ${booking.date} (${booking.slot}) คืนรายได้ ${booking.fee} ฿`,
    successMsg: state.language === 'th' ? "คืนค่ารายได้เรียบร้อยแล้ว" : "Restored revenue successfully",
    failMsg: state.language === 'th' ? "ไม่สามารถคืนค่ารายได้ได้" : "Failed to restore revenue"
  });
}

async function markBookingAsSuspended(bookingId) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  await setBookingExclusionStatus(bookingId, {
    tag: '[งดให้บริการ]',
    stateFlag: 'isSuspended',
    isUndo: false,
    confirmMsg: state.language === 'th'
      ? `ยืนยันระบุรายการจองของ '${booking.name}' เวลา [${booking.slot}] เป็น 'งดให้บริการ'?\n\n(ระบบจะทำการหักลบรายได้จำนวน ${booking.fee.toLocaleString()} บาท ออกจาก Dashboard, หน้าบัญชี และบิลรายวันอัตโนมัติ โดยยังคงบันทึกคิวบนปฏิทินไว้ตามเดิม)`
      : `Mark booking for '${booking.name}' [${booking.slot}] as 'Closed / Suspended'?\n\n(This will deduct ${booking.fee} ฿ from revenue and accounting while keeping the slot reserved on the calendar).`,
    logAction: "งดให้บริการ (Closed/Suspended)",
    logDetails: `ระบุงดให้บริการวันที่ ${booking.date} (${booking.slot}) หักรายได้ ${booking.fee} ฿`,
    successMsg: state.language === 'th' ? "ระบุรายการเป็น 'งดให้บริการ' และหักลบรายได้เรียบร้อยแล้ว" : "Marked as Closed and deducted revenue successfully",
    failMsg: state.language === 'th' ? "ไม่สามารถปรับสถานะงดให้บริการได้" : "Failed to mark as closed"
  });
}

async function undoBookingSuspended(bookingId) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  await setBookingExclusionStatus(bookingId, {
    tag: '[งดให้บริการ]',
    stateFlag: 'isSuspended',
    isUndo: true,
    confirmMsg: state.language === 'th'
      ? `คุณต้องการยกเลิกสถานะ 'งดให้บริการ' ของคุณ '${booking.name}' และคืนค่ารายได้ (${booking.fee.toLocaleString()} บาท) เข้าสู่ระบบบัญชีและ Dashboard ใช่หรือไม่?`
      : `Undo Closed status for '${booking.name}' and restore ${booking.fee} ฿ revenue?`,
    logAction: "ยกเลิกสถานะงดให้บริการ (Undo Closed)",
    logDetails: `ยกเลิกสถานะงดให้บริการวันที่ ${booking.date} (${booking.slot}) คืนรายได้ ${booking.fee} ฿`,
    successMsg: state.language === 'th' ? "คืนค่ารายได้เรียบร้อยแล้ว" : "Restored revenue successfully",
    failMsg: state.language === 'th' ? "ไม่สามารถคืนค่ารายได้ได้" : "Failed to restore revenue"
  });
}

// === Check & Resync Missing Google Sheets / Calendar / LINE Bookings ===
let cachedMissingGoogleGroups = [];

function normalizeSyncKeyDate(d) {
  if (!d) return '';
  const str = String(d).split('T')[0].trim();
  const parts = str.split('-');
  if (parts.length === 3) {
    let y = parseInt(parts[0], 10);
    if (!isNaN(y) && y > 2400) y -= 543;
    return `${y}-${parts[1].padStart(2, '0')}-${parts[2].padStart(2, '0')}`;
  }
  return str;
}

function normalizeSyncKeySlot(s) {
  return String(s || '').replace(/\./g, ':').replace(/\s*-\s*/g, ' - ').trim();
}

function renderMissingGoogleSyncGroups(groups, includeAllPast) {
  const titleEl = document.getElementById('missingGoogleSyncTitle');
  const subtitleEl = document.getElementById('missingGoogleSyncSubtitle');
  const listEl = document.getElementById('missingGoogleSyncList');
  const btnSyncAll = document.getElementById('btnSyncAllMissingGoogle');
  if (!titleEl || !subtitleEl || !listEl || !btnSyncAll) return;

  listEl.innerHTML = '';

  if (groups.length === 0) {
    titleEl.style.color = '#00e676';
    titleEl.textContent = '✅ ไม่พบรายการตกหล่นจาก Google Sheets';
    subtitleEl.textContent = includeAllPast
      ? 'ตรวจสอบจากรายการจองทั้งหมดในระบบแล้ว ข้อมูลตรงกันเรียบร้อย'
      : 'ตรวจสอบตั้งแต่วันนี้ (รวมย้อนหลัง 7 วัน) แล้ว ข้อมูลตรงกับ Google Sheets ทั้งหมด (หากต้องการดูย้อนหลังเก่ากว่านี้ ติ๊ก "รวมย้อนหลังเกิน 7 วัน")';
    btnSyncAll.style.display = 'none';
    return;
  }

  const totalSlotsCount = groups.reduce((acc, g) => acc + g.slots.length, 0);
  titleEl.style.color = '#facc15';
  titleEl.textContent = `⚠️ พบรายการตกหล่นจาก Google จำนวน ${groups.length} รายการ (${totalSlotsCount} ช่วงเวลา)`;
  subtitleEl.textContent = 'รายการเหล่านี้ถูกบันทึกในระบบจอง (Supabase) แล้ว แต่ยังไม่มีใน Google Sheets — กดปุ่มซิงก์เพื่อส่งเข้า Sheet, Calendar และแจ้งเตือน LINE แอดมินย้อนหลัง';
  btnSyncAll.style.display = 'inline-flex';

  groups.forEach((group, idx) => {
    const item = document.createElement('div');
    item.style.cssText = 'display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0.6rem; padding: 0.6rem 0.75rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 8px; font-size: 0.82rem;';

    const dOpt = { day: 'numeric', month: 'short', year: 'numeric' };
    const formattedDate = parseLocalDate(group.date).toLocaleDateString('th-TH', dOpt);
    const hasSlipBadge = group.slipUrl
      ? '<span style="background: rgba(0, 230, 118, 0.14); color: #00e676; padding: 1px 6px; border-radius: 4px; font-size: 0.72rem;">มีสลิป</span>'
      : '<span style="background: rgba(148, 163, 184, 0.18); color: #94a3b8; padding: 1px 6px; border-radius: 4px; font-size: 0.72rem;">ไม่มีสลิป</span>';

    item.innerHTML = `
      <div style="display: flex; flex-direction: column; gap: 0.15rem;">
        <div style="font-weight: 600; color: var(--text-primary);">
          📅 ${escapeHTML(formattedDate)} &nbsp;|&nbsp; <span style="color: var(--accent-color);">${escapeHTML(group.slots.join(', '))}</span>
        </div>
        <div style="font-size: 0.78rem; color: var(--text-secondary);">
          คุณ <strong>${escapeHTML(group.name || '-')}</strong> (${escapeHTML(group.phone || '-')}) &nbsp;•&nbsp; ${group.totalFee.toLocaleString()} ฿ &nbsp;${hasSlipBadge}
        </div>
      </div>
      <button class="btn-resync-single" data-group-idx="${idx}" style="padding: 0.35rem 0.7rem; font-size: 0.78rem; font-weight: 600; border-radius: 6px; border: 1px solid rgba(163, 230, 53, 0.45); background: rgba(163, 230, 53, 0.15); color: #a3e635; cursor: pointer; white-space: nowrap;">
        <i class="fa-solid fa-paper-plane"></i> ซิงก์เข้า Google + แจ้ง LINE
      </button>
    `;

    const btnSingle = item.querySelector('.btn-resync-single');
    if (btnSingle) {
      btnSingle.addEventListener('click', async () => {
        btnSingle.disabled = true;
        btnSingle.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังซิงก์...';
        const ok = await syncMissingBookingGroupToGoogle(group);
        if (ok) {
          cachedMissingGoogleGroups = cachedMissingGoogleGroups.filter(g => g.key !== group.key);
          renderMissingGoogleSyncGroups(cachedMissingGoogleGroups, includeAllPast);
        } else {
          btnSingle.disabled = false;
          btnSingle.innerHTML = '<i class="fa-solid fa-paper-plane"></i> ซิงก์เข้า Google + แจ้ง LINE';
        }
      });
    }

    listEl.appendChild(item);
  });
}

async function syncMissingBookingGroupToGoogle(group) {
  if (!state.config.gasUrl) return false;
  const res = await sendBookingConfirmationNotifications({
    bookingKey: group.invoiceNo || ('RESYNC_' + group.firstId),
    name: group.name || '-',
    phone: group.phone || '-',
    email: group.email || '',
    date: group.date,
    slots: group.slots,
    invoiceNo: group.invoiceNo || '',
    receiptNo: group.receiptNo || (group.invoiceNo ? ('R.' + String(group.invoiceNo).replace('INV.', '')) : ('R.RESYNC_' + group.date.replace(/-/g, ''))),
    lineIdInput: group.lineIdInput || '',
    lineUserId: group.lineUserId || '',
    requireCoach: !!group.requireCoach,
    customerNotes: group.customerNotes || '',
    slipUrl: group.slipUrl || '',
    court: group.court || 'Main Court'
  });

  if (res && (res.status === 'success' || res.status === 'warning')) {
    showToast(`ซิงก์ข้อมูลของ "${group.name}" (${group.slots.join(', ')}) เรียบร้อยแล้ว!`, 'success');
    return true;
  }
  return false;
}

async function checkMissingGoogleSync() {
  const panel = document.getElementById('missingGoogleSyncPanel');
  const titleEl = document.getElementById('missingGoogleSyncTitle');
  const subtitleEl = document.getElementById('missingGoogleSyncSubtitle');
  const listEl = document.getElementById('missingGoogleSyncList');
  const btnSyncAll = document.getElementById('btnSyncAllMissingGoogle');
  const btnCheck = document.getElementById('btnCheckMissingGoogleSync');
  const includeAllPast = Boolean(document.getElementById('chkIncludePastMissingGoogle')?.checked);

  if (!panel || !titleEl || !subtitleEl || !listEl || !btnSyncAll) return;

  if (!state.config.gasUrl) {
    showToast('ไม่พบ Google Apps Script URL ในการตั้งค่า', 'error');
    return;
  }

  panel.style.display = 'block';
  titleEl.style.color = '#facc15';
  titleEl.textContent = '⏳ กำลังดึงข้อมูลจาก Google Sheets มาตรวจสอบเทียบกับระบบ...';
  subtitleEl.textContent = 'กรุณารอสักครู่';
  listEl.innerHTML = '';
  btnSyncAll.style.display = 'none';
  if (btnCheck) btnCheck.disabled = true;

  try {
    const gasJson = await sendGasRequest({ action: "getExistingBookings" });

    if (!gasJson || gasJson.status !== 'success' || !Array.isArray(gasJson.bookings)) {
      throw new Error((gasJson && gasJson.message) ? gasJson.message : 'ไม่สามารถอ่านรายการจาก Google Sheets ได้');
    }

    const sheetKeySet = new Set();
    gasJson.bookings.forEach(gb => {
      const k = `${normalizeSyncKeyDate(gb.date)}|${normalizeSyncKeySlot(gb.slot)}`;
      sheetKeySet.add(k);
    });

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - 7);
    const cutoffStr = formatDateString(cutoffDate);

    const candidateBookings = state.bookings.filter(b => {
      if (b.status === 'pending_hold' || b.status === 'cancelled' || isSystemConfigRow(b)) return false;
      const normDate = normalizeSyncKeyDate(b.date);
      if (!normDate) return false;
      if (!includeAllPast && normDate < cutoffStr) return false;
      const k = `${normDate}|${normalizeSyncKeySlot(b.slot)}`;
      return !sheetKeySet.has(k);
    });

    const groupMap = new Map();
    candidateBookings.forEach(b => {
      const normDate = normalizeSyncKeyDate(b.date);
      const groupIdentity = b.invoiceNo || b.receiptNo || `${b.name || ''}_${b.phone || ''}`;
      const groupKey = `${normDate}|${groupIdentity}`;
      if (!groupMap.has(groupKey)) {
        groupMap.set(groupKey, {
          key: groupKey,
          firstId: b.id,
          date: normDate,
          slots: [],
          name: b.name || '-',
          phone: b.phone || '-',
          email: b.email || '',
          invoiceNo: b.invoiceNo || '',
          receiptNo: b.receiptNo || '',
          lineIdInput: b.lineIdInput || '',
          lineUserId: b.lineUserId || '',
          requireCoach: !!b.requireCoach,
          customerNotes: b.customerNotes || '',
          slipUrl: b.slipUrl || '',
          court: b.court || 'Main Court',
          totalFee: 0
        });
      }
      const g = groupMap.get(groupKey);
      const cleanSlot = normalizeSyncKeySlot(b.slot);
      if (cleanSlot && !g.slots.includes(cleanSlot)) {
        g.slots.push(cleanSlot);
      }
      g.totalFee += (parseFloat(b.fee) || 0);
      if (!g.slipUrl && b.slipUrl) g.slipUrl = b.slipUrl;
      if (!g.customerNotes && b.customerNotes) g.customerNotes = b.customerNotes;
    });

    cachedMissingGoogleGroups = Array.from(groupMap.values()).map(g => {
      g.slots.sort();
      return g;
    }).sort((a, b) => a.date.localeCompare(b.date));

    renderMissingGoogleSyncGroups(cachedMissingGoogleGroups, includeAllPast);
  } catch (err) {
    console.error("Failed to check missing Google sync:", err);
    titleEl.style.color = '#f87171';
    titleEl.textContent = '❌ ตรวจสอบไม่สำเร็จ';
    subtitleEl.textContent = err.message || String(err);
  } finally {
    if (btnCheck) btnCheck.disabled = false;
  }
}

// === Reschedule Booking functions ===
let rescheduleCalendarDate = new Date();
let rescheduleSelectedDateStr = "";

function renderRescheduleCalendar(bookingId) {
  const grid = document.getElementById('rescheduleCalendarGrid');
  const monthTitle = document.getElementById('rescheduleMonthYearTitle');
  if (!grid || !monthTitle) return;

  grid.innerHTML = '';

  const year = getGregorianYear(rescheduleCalendarDate);
  const month = rescheduleCalendarDate.getMonth();

  const thaiMonths = [
    "มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน",
    "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"
  ];
  const enMonths = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  if (state.language === 'th') {
    monthTitle.textContent = `${thaiMonths[month]} ${year + 543}`;
  } else {
    monthTitle.textContent = `${enMonths[month]} ${year}`;
  }

  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();

  for (let i = 0; i < firstDayIndex; i++) {
    const emptyDiv = document.createElement('div');
    grid.appendChild(emptyDiv);
  }

  for (let day = 1; day <= totalDays; day++) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = day;
    
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    btn.style.padding = '0.5rem 0.2rem';
    btn.style.fontSize = '0.8rem';
    btn.style.fontWeight = '500';
    btn.style.borderRadius = '6px';
    btn.style.border = 'none';
    btn.style.background = 'rgba(255,255,255,0.03)';
    btn.style.color = 'var(--text-primary)';
    btn.style.cursor = 'pointer';
    btn.style.transition = 'all 0.15s';
    
    if (dateStr === rescheduleSelectedDateStr) {
      btn.style.border = '1px solid var(--accent-color)';
      btn.style.background = 'rgba(163, 230, 53, 0.15)';
    }

    btn.addEventListener('mouseover', () => {
      btn.style.background = 'rgba(255,255,255,0.08)';
    });
    btn.addEventListener('mouseout', () => {
      if (dateStr === rescheduleSelectedDateStr) {
        btn.style.background = 'rgba(163, 230, 53, 0.15)';
      } else {
        btn.style.background = 'rgba(255,255,255,0.03)';
      }
    });

    btn.addEventListener('click', () => {
      rescheduleSelectedDateStr = dateStr;
      const inputDate = document.getElementById('rescheduleNewDate');
      if (inputDate) {
        inputDate.value = dateStr;
      }
      
      const selectSlot = document.getElementById('rescheduleNewSlot');
      let activeSlot = selectSlot ? selectSlot.value : "08:00 - 09:00";
      
      const isColliding = state.bookings.some(b => 
        b.date === dateStr && 
        b.slot === activeSlot && 
        b.id !== bookingId
      );
      if (isColliding && selectSlot) {
        const bookingsOnDate = state.bookings.filter(b => b.date === dateStr && b.id !== bookingId);
        const allSlots = [
          "08:00 - 09:00", "09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00",
          "12:00 - 13:00", "13:00 - 14:00", "14:00 - 15:00", "15:00 - 16:00",
          "16:00 - 17:00", "17:00 - 18:00", "18:00 - 19:00", "19:00 - 20:00",
          "20:00 - 21:00", "21:00 - 22:00", "22:00 - 23:00"
        ];
        const freeSlot = allSlots.find(slot => !bookingsOnDate.some(b => b.slot === slot));
        if (freeSlot) {
          selectSlot.value = freeSlot;
          activeSlot = freeSlot;
        }
      }
      
      renderRescheduleCalendar(bookingId);
      renderRescheduleAvailability(dateStr, bookingId, activeSlot);
    });

    grid.appendChild(btn);
  }
}

function renderRescheduleAvailability(dateStr, currentBookingId, selectedSlot) {
  const gridContainer = document.getElementById('rescheduleAvailabilityGrid');
  const selectSlot = document.getElementById('rescheduleNewSlot');
  const inputDate = document.getElementById('rescheduleNewDate');
  if (!gridContainer || !selectSlot) return;

  if (inputDate) inputDate.value = dateStr;
  if (selectSlot && selectedSlot) selectSlot.value = selectedSlot;

  gridContainer.innerHTML = '';

  const allSlots = [
    "08:00 - 09:00", "09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00",
    "12:00 - 13:00", "13:00 - 14:00", "14:00 - 15:00", "15:00 - 16:00",
    "16:00 - 17:00", "17:00 - 18:00", "18:00 - 19:00", "19:00 - 20:00",
    "20:00 - 21:00", "21:00 - 22:00", "22:00 - 23:00"
  ];

  const bookingsOnDate = state.bookings.filter(b => b.date === dateStr && b.id !== currentBookingId);

  allSlots.forEach(slot => {
    const isBooked = bookingsOnDate.some(b => b.slot === slot);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = slot;
    
    // Style base (restored to smaller, thin text layout)
    btn.style.padding = '1.0rem 0.5rem';
    btn.style.fontSize = '1.05rem';
    btn.style.fontWeight = '500';
    btn.style.borderRadius = '6px';
    btn.style.border = 'none';
    btn.style.cursor = 'pointer';
    btn.style.transition = 'all 0.2s';
    btn.style.textAlign = 'center';

    if (isBooked) {
      btn.style.background = 'rgba(239, 68, 68, 0.1)';
      btn.style.color = '#ef4444';
      btn.style.border = '1px solid rgba(239, 68, 68, 0.3)';
      btn.style.cursor = 'not-allowed';
      btn.disabled = true;
    } else if (slot === selectedSlot) {
      btn.style.background = 'var(--accent-color)';
      btn.style.color = '#000';
      btn.style.boxShadow = '0 0 8px var(--accent-color)';
      selectSlot.value = slot;
    } else {
      btn.style.background = 'rgba(255,255,255,0.05)';
      btn.style.color = 'var(--text-secondary)';
      btn.style.border = '1px solid var(--panel-border)';
      
      btn.addEventListener('mouseover', () => {
        btn.style.background = 'rgba(255,255,255,0.1)';
        btn.style.color = 'var(--text-primary)';
      });
      btn.addEventListener('mouseout', () => {
        btn.style.background = 'rgba(255,255,255,0.05)';
        btn.style.color = 'var(--text-secondary)';
      });

      btn.addEventListener('click', () => {
        selectSlot.value = slot;
        renderRescheduleAvailability(dateStr, currentBookingId, slot);
      });
    }

    gridContainer.appendChild(btn);
  });
}

function openRescheduleModal(booking) {
  const modal = document.getElementById('rescheduleModal');
  const txtId = document.getElementById('rescheduleBookingId');
  const txtName = document.getElementById('rescheduleCustName');
  const txtOld = document.getElementById('rescheduleOldDateTime');
  const inputDate = document.getElementById('rescheduleNewDate');
  const selectSlot = document.getElementById('rescheduleNewSlot');

  if (modal && txtId && txtName && txtOld && inputDate && selectSlot) {
    txtId.value = booking.id;
    txtName.textContent = booking.name;
    
    const parts = booking.date.split('-');
    const formattedOldDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
    txtOld.textContent = `${formattedOldDate} [${booking.slot}]`;
    
    inputDate.value = booking.date;
    rescheduleSelectedDateStr = booking.date;
    rescheduleCalendarDate = parseLocalDate(booking.date);
    selectSlot.value = booking.slot;
    modal.style.display = 'flex';

    // Render monthly calendar and availability grid
    renderRescheduleCalendar(booking.id);
    renderRescheduleAvailability(booking.date, booking.id, booking.slot);
  }
}

async function handleRescheduleSave() {
  const bookingId = document.getElementById('rescheduleBookingId')?.value;
  let newDate = document.getElementById('rescheduleNewDate')?.value;
  let newSlot = document.getElementById('rescheduleNewSlot')?.value;

  if (!newDate) newDate = rescheduleSelectedDateStr;

  if (!bookingId || !newDate || !newSlot) {
    showToast(state.language === 'th' ? "กรุณากรอกข้อมูลให้ครบถ้วน" : "Please fill in all required fields", 'error');
    return;
  }

  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  // 1. Check double booking collision in active bookings
  const isColliding = state.bookings.some(b => 
    b.date === newDate && 
    b.slot === newSlot && 
    b.id !== bookingId
  );

  if (isColliding) {
    showToast(state.language === 'th' 
      ? "วันและเวลานี้มีผู้จองสนามแล้ว กรุณาเลือกวันหรือเวลาอื่น" 
      : "This slot is already booked. Please choose another date or time.", 'error');
    return;
  }

  showToast(state.language === 'th' ? "กำลังดำเนินการเปลี่ยนเวลา..." : "Rescheduling booking...", 'info');

  const oldDate = booking.date;
  const oldSlot = booking.slot;

  // 2. Update date/time in Supabase
  if (supabaseClient) {
    try {
      const { error } = await supabaseClient
        .from('bookings')
        .update({ 
          booking_date: newDate, 
          time_slot: newSlot 
        })
        .eq('id', bookingId);

      if (error) throw error;
      
      // Update transaction in Supabase
      const newDesc = `ค่าเช่าสนาม: คุณ ${booking.name} (${newSlot}) [Receipt: ${booking.receiptNo}]` + (booking.requireCoach ? ' (+โค้ช)' : '');
      await supabaseClient
        .from('transactions')
        .update({ 
          transaction_date: newDate,
          description: newDesc
        })
        .eq('booking_id', bookingId);
    } catch (e) {
      console.error("Failed to update booking date/time in Supabase:", e);
      showToast(state.language === 'th' ? "เกิดข้อผิดพลาดบนเซิร์ฟเวอร์" : "Server error occurred", 'error');
      return;
    }
  }

  // 3. Update local state
  booking.date = newDate;
  booking.slot = newSlot;
  
  const localTx = state.transactions.find(tx => tx.bookingId === bookingId || tx.id === 'tx_b_' + bookingId);
  if (localTx) {
    localTx.date = newDate;
    localTx.description = `ค่าเช่าสนาม: คุณ ${booking.name} (${newSlot}) [Receipt: ${booking.receiptNo}]` + (booking.requireCoach ? ' (+โค้ช)' : '');
  }

  // 4. Update Google Sheets and Google Calendar via GAS
  if (state.config.gasUrl) {
    try {
      // Step A: Cancel the old booking in Google Sheets & Google Calendar
      await sendGasRequest({
        action: "cancelBooking",
        name: booking.name,
        date: oldDate,
        slot: oldSlot,
        court: booking.court || "Main Court",
        calendarEventId: booking.calendarEventId || booking.calendar_event_id || ""
      });

      // Step B: Send new confirmation for the rescheduled booking details
      const res = await sendGasRequest({
        action: "sendConfirmation",
        bookingKey: "reschedule_" + bookingId + "_" + Date.now(),
        name: booking.name,
        phone: booking.phone,
        email: booking.email || "",
        date: newDate,
        slots: [newSlot],
        invoiceNo: booking.invoiceNo,
        receiptNo: booking.receiptNo,
        lineUserId: booking.lineUserId || "",
        requireCoach: booking.requireCoach,
        slipUrl: booking.slipUrl || "",
        lineIdInput: booking.lineIdInput || "",
        court: booking.court || "Main Court"
      });

      if (res && (res.status === "success" || res.status === "warning") && res.calendarEventIds && res.calendarEventIds.length > 0) {
        const newEventId = res.calendarEventIds[0];
        booking.calendarEventId = newEventId;
        if (supabaseClient) {
          try {
            const { error } = await supabaseClient
              .from('bookings')
              .update({ calendar_event_id: newEventId })
              .eq('id', bookingId);
            if (error) throw error;
          } catch (e) {
            console.error("Failed to update rescheduled calendar_event_id in Supabase:", e);
          }
        }
      }
    } catch (err) {
      console.error("Failed to sync reschedule with Google Apps Script:", err);
    }
  }

  saveStateToStorage();
  
  // บันทึกประวัติการเปลี่ยนเวลาลงระบบ Log
  logAdminActionToGas(
    "เลื่อนเวลา (Reschedule)", 
    booking.name, 
    booking.phone || "-", 
    `เลื่อนจาก ${oldDate} (${oldSlot}) เป็น ${newDate} (${newSlot})`
  );

  document.getElementById('rescheduleModal').style.display = 'none';
  showToast(state.language === 'th' ? "เลื่อนวันและเวลาเรียบร้อยแล้ว!" : "Rescheduled successfully!", 'success');

  // 5. Reload and re-render
  await fetchBookingsFromSupabase(true);
  if (state.isAdminLoggedIn) {
    await fetchTransactionsFromSupabase();
  }
  renderCalendar();
  renderTimeSlots();
  renderBookingsTable();
  if (state.isAdminLoggedIn && document.getElementById('admin').classList.contains('active')) {
    renderAdminDashboard();
  }
}

function openEditBookingModal(booking) {
  const modal = document.getElementById('editBookingModal');
  const txtId = document.getElementById('editBookingId');
  const inputName = document.getElementById('editCustName');
  const inputPhone = document.getElementById('editCustPhone');
  const inputEmail = document.getElementById('editCustEmail');
  const inputLineId = document.getElementById('editCustLineId');
  const inputFee = document.getElementById('editCustFee');

  if (modal && txtId && inputName && inputPhone && inputEmail && inputLineId) {
    txtId.value = booking.id;
    inputName.value = booking.name || "";
    inputPhone.value = booking.phone || "";
    inputEmail.value = booking.email || "";
    inputLineId.value = booking.lineUserId || "";
    if (inputFee) {
      inputFee.value = (typeof booking.fee !== 'undefined' && booking.fee !== null) ? booking.fee : getSlotPrice(booking.slot);
    }
    modal.style.display = 'flex';
  }
}

async function handleEditBookingSave() {
  const bookingId = document.getElementById('editBookingId')?.value;
  const newName = document.getElementById('editCustName')?.value.trim();
  const newPhone = document.getElementById('editCustPhone')?.value.trim();
  const newEmail = document.getElementById('editCustEmail')?.value.trim();
  const newLineUserId = document.getElementById('editCustLineId')?.value.trim();
  const rawFeeVal = parseFloat(document.getElementById('editCustFee')?.value);

  if (!bookingId || !newName || !newPhone) {
    showToast(state.language === 'th' ? "กรุณากรอกชื่อและเบอร์โทรศัพท์" : "Please fill in Name and Phone number", 'error');
    return;
  }

  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  const newFee = (!isNaN(rawFeeVal) && rawFeeVal >= 0) ? rawFeeVal : getSlotPrice(booking.slot);
  const effectiveLineUserId = newLineUserId ? newLineUserId : (booking.lineUserId || "");

  showToast(state.language === 'th' ? "กำลังบันทึกข้อมูล..." : "Saving customer info...", 'info');

  // 1. Update details in Supabase
  if (supabaseClient) {
    try {
      const { error } = await supabaseClient
        .from('bookings')
        .update({ 
          customer_name: newName, 
          phone: newPhone,
          email: newEmail || null,
          line_user_id: effectiveLineUserId || null,
          fee: newFee
        })
        .eq('id', bookingId);

      if (error) throw error;
    } catch (e) {
      console.error("Failed to update customer info in Supabase:", e);
      showToast(state.language === 'th' ? "บันทึกล้มเหลวในฐานข้อมูล" : "Failed to save to database", 'error');
      return;
    }
  }

  // Update local state
  booking.name = newName;
  booking.phone = newPhone;
  booking.email = newEmail;
  booking.lineUserId = effectiveLineUserId;
  booking.fee = newFee;
  saveStateToStorage();

  // 2. Notify Google Apps Script to update sheet and calendar event
  if (state.config.gasUrl) {
    try {
      await sendGasRequest({
        action: "updateNotes",
        id: bookingId,
        name: newName,
        phone: newPhone,
        email: newEmail || '',
        lineUserId: effectiveLineUserId || '',
        date: booking.date,
        slot: booking.slot,
        court: booking.court || 'Main Court',
        receiptNo: booking.receiptNo,
        requireCoach: booking.requireCoach,
        adminNotes: booking.adminNotes || ''
      });
    } catch (err) {
      console.error("Failed to sync customer info update with GAS:", err);
    }
  }

  // บันทึกประวัติการแก้ไขข้อมูลลงระบบ Log
  logAdminActionToGas(
    "แก้ไขข้อมูลลูกค้า (Edit Info)", 
    newName, 
    newPhone, 
    `แก้ไขข้อมูล ของรายการวันที่ ${booking.date} (${booking.slot})`
  );

  document.getElementById('editBookingModal').style.display = 'none';
  showToast(state.language === 'th' ? "แก้ไขข้อมูลลูกค้าเรียบร้อยแล้ว!" : "Customer info updated successfully!", 'success');

  // Reload and rerender UI
  renderCalendar();
  renderTimeSlots();
  renderBookingsTable();
  if (state.isAdminLoggedIn && document.getElementById('admin').classList.contains('active')) {
    renderAdminDashboard();
  }
}

function openEditFeeModal(booking) {
  const modal = document.getElementById('editFeeModal');
  const txtId = document.getElementById('editFeeBookingId');
  const lblDate = document.getElementById('lblEditFeeDate');
  const lblSlot = document.getElementById('lblEditFeeSlot');
  const lblName = document.getElementById('lblEditFeeName');
  const inputFee = document.getElementById('editFeeInput');

  if (modal && txtId && inputFee) {
    txtId.value = booking.id;
    if (lblDate) lblDate.textContent = booking.date || "-";
    if (lblSlot) lblSlot.textContent = booking.slot || "-";
    if (lblName) lblName.textContent = booking.name || "-";
    inputFee.value = (typeof booking.fee !== 'undefined' && booking.fee !== null) ? booking.fee : getSlotPrice(booking.slot);
    modal.style.display = 'flex';
    setTimeout(() => {
      inputFee.focus();
      inputFee.select();
    }, 50);
  }
}

async function handleEditFeeSave() {
  const bookingId = document.getElementById('editFeeBookingId')?.value;
  const rawFeeVal = parseFloat(document.getElementById('editFeeInput')?.value);

  if (!bookingId || isNaN(rawFeeVal) || rawFeeVal < 0) {
    showToast(state.language === 'th' ? "กรุณาระบุราคาค่าบริการที่ถูกต้อง" : "Please enter a valid court fee", 'error');
    return;
  }

  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  const oldFee = booking.fee;
  const newFee = rawFeeVal;

  showToast(state.language === 'th' ? "กำลังบันทึกราคาใหม่..." : "Saving new fee...", 'info');

  // 1. Update fee in Supabase
  if (supabaseClient) {
    try {
      const { error } = await supabaseClient
        .from('bookings')
        .update({ fee: newFee })
        .eq('id', bookingId);

      if (error) throw error;
    } catch (e) {
      console.error("Failed to update fee in Supabase:", e);
      showToast(state.language === 'th' ? "บันทึกล้มเหลวในฐานข้อมูล" : "Failed to save to database", 'error');
      return;
    }
  }

  // Update local state
  booking.fee = newFee;
  saveStateToStorage();

  // 2. Notify Google Apps Script
  if (state.config.gasUrl) {
    try {
      sendGasRequest({
        action: "updateNotes",
        id: bookingId,
        name: booking.name,
        phone: booking.phone,
        email: booking.email || '',
        lineUserId: booking.lineUserId || '',
        date: booking.date,
        slot: booking.slot,
        court: booking.court || 'Main Court',
        fee: newFee,
        receiptNo: booking.receiptNo,
        requireCoach: booking.requireCoach,
        adminNotes: booking.adminNotes || ''
      }).catch(console.error);
    } catch (err) {
      console.error("Failed to sync fee update with GAS:", err);
    }
  }

  // Log admin action
  logAdminActionToGas(
    "แก้ไขราคาค่าบริการ (Edit Fee)", 
    booking.name, 
    booking.phone, 
    `แก้ไขราคาค่าบริการของวันที่ ${booking.date} (${booking.slot}) จาก ${oldFee || 0} เป็น ${newFee.toLocaleString()} บาท`
  );

  document.getElementById('editFeeModal').style.display = 'none';
  showToast(state.language === 'th' ? `อัปเดตราคาเป็น ${newFee.toLocaleString()} บาท เรียบร้อยแล้ว!` : "Court fee updated successfully!", 'success');

  // Reload and rerender UI
  renderCalendar();
  renderTimeSlots();
  renderBookingsTable();
  if (state.isAdminLoggedIn && document.getElementById('admin').classList.contains('active')) {
    renderAdminDashboard();
  }
}

async function toggleCoachStatus(bookingId) {
  const booking = state.bookings.find(b => b.id === bookingId);
  if (!booking) return;

  const newRequireCoach = !booking.requireCoach;
  
  if (supabaseClient) {
    try {
      const { error } = await supabaseClient
        .from('bookings')
        .update({ require_coach: newRequireCoach })
        .eq('id', bookingId);
      if (error) throw error;
    } catch (e) {
      console.error("Failed to update coach status in Supabase:", e);
      showToast(state.language === 'th' ? "อัปเดตสถานะโค้ชล้มเหลว" : "Failed to update coach status", 'error');
      return;
    }
  }

  // Update local state
  booking.requireCoach = newRequireCoach;
  saveStateToStorage();
  
  // Notify Google Apps Script to update sheet and calendar event
  if (state.config.gasUrl) {
    showToast(state.language === 'th' ? "กำลังซิงก์ข้อมูลไปที่ Google..." : "Syncing to Google...", 'info');
    sendGasRequest({
      action: "updateNotes",
      name: booking.name,
      phone: booking.phone,
      date: booking.date,
      slot: booking.slot,
      court: booking.court || 'Main Court',
      receiptNo: booking.receiptNo,
      requireCoach: newRequireCoach,
      adminNotes: booking.adminNotes || ''
    })
    .then(r => {
      if (r && r.status === 'success') {
        showToast(state.language === 'th' ? "อัปเดตข้อมูลบน Google สำเร็จ" : "Successfully synced with Google", 'success');
      } else {
        console.warn("GAS update status:", r);
      }
    })
    .catch(err => {
      console.error("GAS booking update trigger failed:", err);
      showToast(state.language === 'th' ? "อัปเดตบน Google ล้มเหลว" : "Google sync failed", 'error');
    });
  }

  // Rerender dashboard, calendar, slots
  renderAdminDashboard();
  renderCalendar();
  renderTimeSlots();
}

async function updateBookingNoteInSupabase(bookingId, noteText) {
  if (supabaseClient) {
    try {
      const { error } = await supabaseClient
        .from('bookings')
        .update({ admin_notes: noteText })
        .eq('id', bookingId);

      if (error) throw error;
    } catch (error) {
      console.error("Failed to update booking note in Supabase:", error);
      showToast(state.language === 'th' ? "บันทึกโน้ตล้มเหลว" : "Failed to save note on server", 'error');
      return;
    }
  }

  // Update local state
  const booking = state.bookings.find(b => b.id === bookingId);
  if (booking) {
    booking.adminNotes = noteText;
    saveStateToStorage();
    
    // Notify Apps Script to update note on Google Sheets and Google Calendar
    if (state.config.gasUrl) {
      sendGasRequest({
        action: "updateNotes",
        id: bookingId,
        name: booking.name,
        phone: booking.phone,
        date: booking.date,
        slot: booking.slot,
        receiptNo: booking.receiptNo,
        requireCoach: booking.requireCoach,
        customerNotes: booking.customerNotes || "",
        adminNotes: noteText,
        calendarEventId: booking.calendarEventId || ""
      }).catch(err => console.error("GAS booking notes update trigger failed:", err));
    }
  }
}

async function deleteTransaction(txId) {
  if (supabaseClient) {
    try {
      const { error } = await supabaseClient
        .from('transactions')
        .delete()
        .eq('id', txId);

      if (error) throw error;
      
      state.transactions = state.transactions.filter(tx => tx.id !== txId);
      saveStateToStorage();

      if (state.config.gasUrl) {
        sendGasRequest({
          action: "deleteTransaction",
          id: txId
        }).catch(err => console.warn("Background GAS delete error:", err));
      }

      showToast(translations[state.language].toastTxDeleted, 'success');
    } catch (error) {
      console.error("Failed to delete transaction in Supabase:", error);
      showToast(state.language === 'th' ? "ลบธุรกรรมในเซิร์ฟเวอร์ล้มเหลว" : "Failed to delete transaction on server", 'error');
      return;
    }
  } else {
    state.transactions = state.transactions.filter(tx => tx.id !== txId);
    saveStateToStorage();
    showToast(translations[state.language].toastTxDeleted, 'success');
  }

  renderAdminDashboard();
}

// ----------------------------------------------------
// LIFF Initialization
// ----------------------------------------------------
async function initLiff() {
  // Wait up to 2 seconds for LIFF SDK script to load on slower mobile networks
  let retries = 0;
  while (typeof liff === 'undefined' && retries < 20) {
    await new Promise(resolve => setTimeout(resolve, 100));
    retries++;
  }

  // NOTE: Auto-refresh timer is managed exclusively in init() to avoid duplicate API calls.
  // Do NOT add another setInterval here.

  if (state.config.liffId && typeof liff !== 'undefined') {
    try {
      await liff.init({ liffId: state.config.liffId });
      
      const btnLiffLogin = document.getElementById('btnLiffLogin');
      const liffProfileBox = document.getElementById('liffProfileBox');
      
      if (liff.isLoggedIn()) {
        const profile = await liff.getProfile();
        state.liffProfile = profile;
        
        if (btnLiffLogin) btnLiffLogin.style.display = 'none';
        if (liffProfileBox) {
          liffProfileBox.style.display = 'flex';
          const pic = document.getElementById('liffProfilePic');
          if (pic && profile.pictureUrl) pic.src = profile.pictureUrl;
          const name = document.getElementById('liffProfileName');
          if (name) name.textContent = profile.displayName;
        }
        if (profile && profile.userId && !state.currentHoldId) {
          restoreActiveHoldByLiffUserId(profile.userId);
        }
      } else {
        if (liffProfileBox) liffProfileBox.style.display = 'none';
        if (btnLiffLogin) {
          btnLiffLogin.style.display = 'inline-flex';
          btnLiffLogin.onclick = () => {
            liff.login();
          };
        }
      }
    } catch (err) {
      console.error("LIFF Init Error:", err);
    }
  }
}

// ----------------------------------------------------
// Customer UI: Booking Search Logic
// ----------------------------------------------------
function initBookingSearch() {
  const btnSearch = document.getElementById('btnSearchBooking');
  const searchInput = document.getElementById('custSearchInput');
  if (btnSearch && searchInput) {
    btnSearch.addEventListener('click', () => performBookingSearch(searchInput.value));
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') performBookingSearch(searchInput.value);
    });
  }
}

async function performBookingSearch(query, isSilent = false) {
  query = (query || '').trim().toLowerCase();
  state.lastSearchQuery = query;

  const tbody = document.getElementById('searchResultTableBody');
  const resultArea = document.getElementById('searchResultArea');
  const summaryTitle = document.getElementById('searchSummaryTitle');
  const summarySubtitle = document.getElementById('searchSummarySubtitle');
  if (!tbody || !resultArea || !summaryTitle || !summarySubtitle) return;

  if (!query) {
    if (!isSilent) {
      showToast(state.language === 'th' ? 'กรุณากรอกชื่อลูกค้าเพื่อค้นหา' : 'Please enter a customer name to search', 'error');
    }
    resultArea.style.display = 'none';
    return;
  }

  let searchPool = state.bookings;

  // For public customers (non-admin), perform lightweight on-demand search in Supabase instead of pre-loading all historical bookings
  if (supabaseClient && !state.isAdminLoggedIn) {
    if (!isSilent) {
      resultArea.style.display = 'block';
      summaryTitle.textContent = state.language === 'th' ? 'กำลังค้นหารายการจอง...' : 'Searching bookings...';
      summarySubtitle.textContent = '';
      tbody.innerHTML = `<tr><td colspan="8" class="empty-state"><i class="fa-solid fa-spinner fa-spin"></i>${state.language === 'th' ? 'กำลังค้นหาข้อมูล...' : 'Loading...'}</td></tr>`;
    }
    try {
      const safeQ = query.replace(/[,()*%]/g, '').trim();
      if (safeQ) {
        const orFilter = `customer_name.ilike.%${safeQ}%,phone.ilike.%${safeQ}%,admin_notes.ilike.%${safeQ}%`;
        const { data: matchedRows, error: searchErr } = await supabaseClient
          .from('bookings')
          .select('id,booking_date,time_slot,customer_name,phone,require_coach,fee,admin_notes,receipt_no,status')
          .or('status.is.null,status.neq.cancelled')
          .or(orFilter)
          .order('booking_date', { ascending: false })
          .limit(300);

        if (searchErr) throw searchErr;

        searchPool = (matchedRows || [])
          .filter(b => b.status !== 'pending_hold' && b.status !== 'cancelled' && !isSystemConfigRow(b))
          .map(b => mapSupabaseBookingRow(b));
      } else {
        searchPool = [];
      }
    } catch (err) {
      console.warn("On-demand booking search error:", err);
    }
  }

  // Filter bookings matching name OR phone number OR admin notes
  const results = searchPool.filter(b => {
    if (b.status === 'pending_hold') return false;
    const nameMatch = (b.name || '').toLowerCase().includes(query);
    const cleanQueryPhone = query.replace(/[^0-9]/g, '');
    const phoneMatch = b.phone && b.phone.replace(/[^0-9]/g, '').includes(cleanQueryPhone);
    const notesMatch = b.adminNotes && b.adminNotes.toLowerCase().includes(query);
    return nameMatch || (cleanQueryPhone !== '' && phoneMatch) || notesMatch;
  });

  resultArea.style.display = 'block';
  tbody.innerHTML = '';

  if (results.length === 0) {
    summaryTitle.textContent = state.language === 'th' ? `ไม่พบรายการจองสำหรับ "${query}"` : `No bookings found for "${query}"`;
    summarySubtitle.textContent = state.language === 'th' ? 'กรุณาตรวจสอบชื่อ-นามสกุลแล้วลองอีกครั้ง' : 'Please check the name and try again.';
    tbody.innerHTML = `<tr><td colspan="8" class="empty-state"><i class="fa-regular fa-calendar-xmark"></i>${state.language === 'th' ? 'ไม่พบข้อมูลการจอง' : 'No booking data found'}</td></tr>`;
    return;
  }

  // Sort results: newest bookings first
  results.sort((a, b) => parseBookingDateTime(b.date, b.slot) - parseBookingDateTime(a.date, a.slot));

  // Calculate stats for matching bookings
  const totalHours = results.length;
  const totalFee = results.reduce((sum, b) => sum + b.fee, 0);

  summaryTitle.textContent = state.language === 'th' ? 
    `พบรายการจองทั้งหมด ${totalHours} รายการ` : 
    `Found ${totalHours} bookings in total`;
  summarySubtitle.textContent = state.language === 'th' ? 
    `ยอดเงินรวมทั้งหมด: ${totalFee.toLocaleString()} ฿` : 
    `Total fee: ${totalFee.toLocaleString()} ฿`;

  results.forEach(booking => {
    const row = document.createElement('tr');
    
    const dOpt = { day: 'numeric', month: 'short', year: 'numeric' };
    const formattedDate = parseLocalDate(booking.date).toLocaleDateString(state.language === 'th' ? 'th-TH' : 'en-US', dOpt);

    const coachBadgeText = booking.requireCoach ? 
      translations[state.language].txtNeedCoach : translations[state.language].txtNoCoach;
    const coachBadgeClass = booking.requireCoach ? 'badge coach' : 'badge no-coach';

    row.innerHTML = `
      <td style="font-weight: 500;">${escapeHTML(formattedDate)}</td>
      <td class="text-accent" style="font-weight: 600;">${escapeHTML(booking.slot)}</td>
      <td style="font-weight: 600;">${escapeHTML(booking.name)}</td>
      <td style="font-family: monospace; font-size: 0.9rem;">${escapeHTML(booking.phone || '-')}</td>
      <td><span class="${coachBadgeClass}">${coachBadgeText}</span></td>
      <td style="font-weight: 600;">${booking.fee.toLocaleString()} ฿</td>
      <td style="font-size: 0.85rem; color: var(--text-secondary);">${escapeHTML(booking.adminNotes || '-')}</td>
      <td style="font-family: monospace; font-size: 0.85rem; color: #00e676;">${escapeHTML(booking.receiptNo || '-')}</td>
    `;
    tbody.appendChild(row);
  });
}

// Check and recover admin session if active
async function checkAdminSession() {
  if (supabaseClient) {
    try {
      const { data: { session }, error } = await supabaseClient.auth.getSession();
      if (error) throw error;
      if (session && session.user && session.user.email === 'admin@grandslam.com') {
        state.isAdminLoggedIn = true;
        await fetchTransactionsFromSupabase();
      }
    } catch (e) {
      console.warn("Session check failed:", e);
    }
  }
}

// Start app
async function init() {
  loadStateFromStorage();

  // Guarantee valid Date objects for calendar rendering
  if (!state.currentDate || isNaN(new Date(state.currentDate).getTime())) {
    state.currentDate = new Date();
  } else if (!(state.currentDate instanceof Date)) {
    state.currentDate = new Date(state.currentDate);
  }

  if (!state.selectedDate || isNaN(new Date(state.selectedDate).getTime())) {
    state.selectedDate = new Date();
  } else if (!(state.selectedDate instanceof Date)) {
    state.selectedDate = new Date(state.selectedDate);
  }

  setupTabNavigation();

  // Render Calendar and Time Slots IMMEDIATELY on load from local cache (0ms latency, 0 extra Egress)
  renderCalendar();
  renderTimeSlotsUI();

  // Check admin session first so we only perform ONE optimal fetch on init
  try {
    await checkAdminSession();
    await fetchBookingsFromSupabase(true);
  } catch (err) {
    console.warn("Background fetch error on init:", err);
  }
  
  // Re-render calendar & slots UI after fetching remote data (no duplicate fetch)
  renderCalendar();
  renderTimeSlotsUI();

  applyLanguage();
  initLiff();

  const prevBtn = document.getElementById('prevMonthBtn');
  const nextBtn = document.getElementById('nextMonthBtn');

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      state.currentDate.setMonth(state.currentDate.getMonth() - 1);
      const today = new Date();
      if (state.currentDate.getFullYear() === today.getFullYear() && state.currentDate.getMonth() === today.getMonth()) {
        state.selectedDate = new Date();
      } else {
        state.selectedDate = new Date(state.currentDate.getFullYear(), state.currentDate.getMonth(), 1);
      }
      state.selectedSlots = [];
      hideSummaryPanel();
      renderCalendar();
      renderTimeSlots();
    });
    nextBtn.addEventListener('click', () => {
      state.currentDate.setMonth(state.currentDate.getMonth() + 1);
      const today = new Date();
      if (state.currentDate.getFullYear() === today.getFullYear() && state.currentDate.getMonth() === today.getMonth()) {
        state.selectedDate = new Date();
      } else {
        state.selectedDate = new Date(state.currentDate.getFullYear(), state.currentDate.getMonth(), 1);
      }
      state.selectedSlots = [];
      hideSummaryPanel();
      renderCalendar();
      renderTimeSlots();
    });
  }

  const langSelect = document.getElementById('langSwitch');
  if (langSelect) {
    langSelect.addEventListener('change', (e) => {
      state.language = e.target.value;
      saveStateToStorage();
      applyLanguage();
    });
  }

  initBookingWizard();
  initAdminAuth();
  initAdminForms();
  initBookingSearch();
  restoreActiveHoldSessionIfAny();

  const txDateInput = document.getElementById('txDate');
  if (txDateInput) {
    const today = new Date();
    const y = getGregorianYear(today);
    const m = String(today.getMonth() + 1).padStart(2, '0');
    const d = String(today.getDate()).padStart(2, '0');
    txDateInput.value = `${y}-${m}-${d}`;
  }

  // Set up Admin Filters
  const monthFilter = document.getElementById('adminMonthFilter');
  const yearFilter = document.getElementById('adminYearFilter');
  const clearMonthFilterBtn = document.getElementById('btnClearMonthFilter');

  if (monthFilter) {
    monthFilter.addEventListener('change', () => {
      renderAdminDashboard();
    });
  }

  if (yearFilter) {
    yearFilter.addEventListener('change', () => {
      const slotYearSelect = document.getElementById('slotStatYearFilter');
      if (slotYearSelect && yearFilter.value !== '') {
        slotYearSelect.value = yearFilter.value;
      }
      renderAdminDashboard();
    });
  }

  if (clearMonthFilterBtn) {
    clearMonthFilterBtn.addEventListener('click', () => {
      if (monthFilter) monthFilter.value = '';
      if (yearFilter) yearFilter.value = '';
      renderAdminDashboard();
    });
  }

  // Set up Bookings Table Filters
  const bookingMonthFilter = document.getElementById('bookingMonthFilter');
  const bookingYearFilter = document.getElementById('bookingYearFilter');
  const clearBookingFiltersBtn = document.getElementById('btnClearBookingFilters');

  if (bookingMonthFilter) {
    bookingMonthFilter.addEventListener('change', () => {
      renderBookingsTable();
    });
  }

  if (bookingYearFilter) {
    bookingYearFilter.addEventListener('change', () => {
      renderBookingsTable();
    });
  }

  if (clearBookingFiltersBtn) {
    clearBookingFiltersBtn.addEventListener('click', () => {
      if (bookingMonthFilter) bookingMonthFilter.value = '';
      if (bookingYearFilter) bookingYearFilter.value = '';
      renderBookingsTable();
    });
  }

  // Set up Check & Resync Missing Google Bookings Panel
  const btnCheckMissingGoogleSync = document.getElementById('btnCheckMissingGoogleSync');
  const btnCloseMissingGooglePanel = document.getElementById('btnCloseMissingGooglePanel');
  const chkIncludePastMissingGoogle = document.getElementById('chkIncludePastMissingGoogle');
  const btnSyncAllMissingGoogle = document.getElementById('btnSyncAllMissingGoogle');

  if (btnCheckMissingGoogleSync) {
    btnCheckMissingGoogleSync.addEventListener('click', checkMissingGoogleSync);
  }
  if (btnCloseMissingGooglePanel) {
    btnCloseMissingGooglePanel.addEventListener('click', () => {
      const panel = document.getElementById('missingGoogleSyncPanel');
      if (panel) panel.style.display = 'none';
    });
  }
  if (chkIncludePastMissingGoogle) {
    chkIncludePastMissingGoogle.addEventListener('change', checkMissingGoogleSync);
  }
  if (btnSyncAllMissingGoogle) {
    btnSyncAllMissingGoogle.addEventListener('click', async () => {
      if (cachedMissingGoogleGroups.length === 0) return;
      btnSyncAllMissingGoogle.disabled = true;
      btnSyncAllMissingGoogle.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังซิงก์ทั้งหมด...';
      const remaining = [];
      for (const group of cachedMissingGoogleGroups) {
        const ok = await syncMissingBookingGroupToGoogle(group);
        if (!ok) remaining.push(group);
      }
      cachedMissingGoogleGroups = remaining;
      const includeAllPast = Boolean(document.getElementById('chkIncludePastMissingGoogle')?.checked);
      renderMissingGoogleSyncGroups(cachedMissingGoogleGroups, includeAllPast);
      btnSyncAllMissingGoogle.disabled = false;
      btnSyncAllMissingGoogle.innerHTML = '<i class="fa-solid fa-cloud-arrow-up"></i> ซิงก์ทั้งหมด + แจ้ง LINE';
    });
  }

  // Set up Ledger Table Filters & Export Handlers
  const txSearchInput = document.getElementById('txSearchInput');
  const txTypeFilter = document.getElementById('txTypeFilter');
  const txYearFilter = document.getElementById('txYearFilter');
  const txMonthFilter = document.getElementById('txMonthFilter');
  const btnClearTxFilter = document.getElementById('btnClearTxFilter');
  const btnExportTxCsv = document.getElementById('btnExportTxCsv');
  const btnSyncTxToSheets = document.getElementById('btnSyncTxToSheets');

  if (txSearchInput) {
    txSearchInput.addEventListener('input', () => {
      renderLedgerTable();
    });
  }
  if (txTypeFilter) {
    txTypeFilter.addEventListener('change', () => {
      renderLedgerTable();
    });
  }
  if (txYearFilter) {
    txYearFilter.addEventListener('change', () => {
      renderLedgerTable();
    });
  }
  if (txMonthFilter) {
    txMonthFilter.addEventListener('change', () => {
      renderLedgerTable();
    });
  }
  if (btnClearTxFilter) {
    btnClearTxFilter.addEventListener('click', () => {
      if (txSearchInput) txSearchInput.value = '';
      if (txTypeFilter) txTypeFilter.value = '';
      if (txYearFilter) txYearFilter.value = '';
      if (txMonthFilter) txMonthFilter.value = '';
      renderLedgerTable();
    });
  }
  if (btnExportTxCsv) {
    btnExportTxCsv.addEventListener('click', exportLedgerToCsv);
  }
  if (btnSyncTxToSheets) {
    btnSyncTxToSheets.addEventListener('click', syncTransactionsToGoogleSheets);
  }

  // === Reschedule Modal Event Handlers ===
  const rescheduleModal = document.getElementById('rescheduleModal');
  const btnRescheduleClose = document.getElementById('btnRescheduleClose');
  const btnRescheduleCancel = document.getElementById('btnRescheduleCancel');
  const btnRescheduleSave = document.getElementById('btnRescheduleSave');

  if (btnRescheduleClose) {
    btnRescheduleClose.addEventListener('click', () => {
      rescheduleModal.style.display = 'none';
    });
  }
  if (btnRescheduleCancel) {
    btnRescheduleCancel.addEventListener('click', () => {
      rescheduleModal.style.display = 'none';
    });
  }
  if (btnRescheduleSave) {
    btnRescheduleSave.addEventListener('click', handleRescheduleSave);
  }

  // === Edit Customer Info Modal Event Handlers ===
  const editBookingModal = document.getElementById('editBookingModal');
  const btnEditBookingClose = document.getElementById('btnEditBookingClose');
  const btnEditBookingCancel = document.getElementById('btnEditBookingCancel');
  const btnEditBookingSave = document.getElementById('btnEditBookingSave');

  if (btnEditBookingClose) {
    btnEditBookingClose.addEventListener('click', () => {
      editBookingModal.style.display = 'none';
    });
  }
  if (btnEditBookingCancel) {
    btnEditBookingCancel.addEventListener('click', () => {
      editBookingModal.style.display = 'none';
    });
  }
  if (btnEditBookingSave) {
    btnEditBookingSave.addEventListener('click', handleEditBookingSave);
  }

  // === Edit Court Fee Modal Event Handlers ===
  const editFeeModal = document.getElementById('editFeeModal');
  const btnEditFeeClose = document.getElementById('btnEditFeeClose');
  const btnEditFeeCancel = document.getElementById('btnEditFeeCancel');
  const btnEditFeeSave = document.getElementById('btnEditFeeSave');

  if (btnEditFeeClose && editFeeModal) {
    btnEditFeeClose.addEventListener('click', () => {
      editFeeModal.style.display = 'none';
    });
  }
  if (btnEditFeeCancel && editFeeModal) {
    btnEditFeeCancel.addEventListener('click', () => {
      editFeeModal.style.display = 'none';
    });
  }
  if (btnEditFeeSave) {
    btnEditFeeSave.addEventListener('click', handleEditFeeSave);
  }

  const reschedulePrevMonthBtn = document.getElementById('reschedulePrevMonthBtn');
  const rescheduleNextMonthBtn = document.getElementById('rescheduleNextMonthBtn');

  if (reschedulePrevMonthBtn) {
    reschedulePrevMonthBtn.addEventListener('click', () => {
      rescheduleCalendarDate.setMonth(rescheduleCalendarDate.getMonth() - 1);
      const bookingId = document.getElementById('rescheduleBookingId')?.value;
      renderRescheduleCalendar(bookingId);
    });
  }

  if (rescheduleNextMonthBtn) {
    rescheduleNextMonthBtn.addEventListener('click', () => {
      rescheduleCalendarDate.setMonth(rescheduleCalendarDate.getMonth() + 1);
      const bookingId = document.getElementById('rescheduleBookingId')?.value;
      renderRescheduleCalendar(bookingId);
    });
  }

  // === Auto-refresh mechanism (Egress-optimized) ===
  // Skip when tab is hidden in background; refresh every 2 mins when visible; transactions every 5 mins for active admin
  if (state.autoRefreshTimer) clearInterval(state.autoRefreshTimer);
  state.autoRefreshTimer = setInterval(async () => {
    if (document.hidden) return;
    if (!state.config.supabaseUrl || !state.config.supabaseKey || state.isFetchingBookings) return;

    const isBookingTab = document.getElementById('booking')?.classList.contains('active');
    const isAvailTab = document.getElementById('availability')?.classList.contains('active');
    const isAdminTab = document.getElementById('admin')?.classList.contains('active');

    // Only poll when user is actively viewing a live schedule or admin tab
    if (!isBookingTab && !isAvailTab && !(state.isAdminLoggedIn && isAdminTab)) {
      return;
    }

    if (isBookingTab && !state.isAdminLoggedIn) {
      const selectedDateStr = `${getGregorianYear(state.selectedDate)}-${String(state.selectedDate.getMonth() + 1).padStart(2, '0')}-${String(state.selectedDate.getDate()).padStart(2, '0')}`;
      await fetchBookingsFromSupabase(true, { dateOnly: selectedDateStr, includeConfig: false });
    } else {
      await fetchBookingsFromSupabase(true, { includeConfig: false });
    }

    // Refresh transactions at most once every 5 minutes when admin dashboard is active
    if (state.isAdminLoggedIn && isAdminTab && (Date.now() - (state.lastTxFetchTs || 0) >= 300000)) {
      await fetchTransactionsFromSupabase();
    }

    if (isBookingTab) {
      renderTimeSlotsUI();
    }
    if (isAvailTab) {
      renderAvailabilityGrid();
    }
    if (state.isAdminLoggedIn && isAdminTab) {
      renderAdminDashboard();
    }
  }, 120000);

  // Initialize Weekly Availability Start Date (Monday of current week)
  state.availabilityStartOfWeek = getMonday(new Date());

  const prevWeekBtn = document.getElementById('prevWeekBtn');
  const nextWeekBtn = document.getElementById('nextWeekBtn');
  if (prevWeekBtn && nextWeekBtn) {
    prevWeekBtn.addEventListener('click', () => {
      state.availabilityStartOfWeek.setDate(state.availabilityStartOfWeek.getDate() - 7);
      renderAvailabilityGrid();
    });
    nextWeekBtn.addEventListener('click', () => {
      state.availabilityStartOfWeek.setDate(state.availabilityStartOfWeek.getDate() + 7);
      renderAvailabilityGrid();
    });
  }

  showView('booking');
}

// ----------------------------------------------------
// Weekly Availability Grid Helper Functions
// ----------------------------------------------------
function getMonday(d) {
  const date = new Date(d);
  const day = date.getDay();
  const diff = date.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(date.setDate(diff));
}

function renderAvailabilityGrid() {
  const container = document.getElementById('availabilityGridContainer');
  const weekRangeLabel = document.getElementById('currentWeekRange');
  if (!container || !weekRangeLabel) return;

  container.innerHTML = '';

  // Get date range array (7 days: Monday to Sunday)
  const days = [];
  if (!state.availabilityStartOfWeek || isNaN(new Date(state.availabilityStartOfWeek).getTime())) {
    state.availabilityStartOfWeek = getMonday(new Date());
  }
  const start = new Date(state.availabilityStartOfWeek);
  for (let i = 0; i < 7; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    days.push(d);
  }

  // Set Date Range label: "Mon 20-07-26 → Sun 26-07-26"
  const formatDateForRange = (date) => {
    const dayName = date.toLocaleString('en-US', { weekday: 'short' });
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(getGregorianYear(date)).slice(-2);
    return `${dayName} ${day}-${month}-${year}`;
  };
  weekRangeLabel.textContent = `${formatDateForRange(days[0])} → ${formatDateForRange(days[6])}`;

  // Time slots matching the system slots
  const timeSlots = [
    "08:00 - 09:00", "09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00",
    "12:00 - 13:00", "13:00 - 14:00", "14:00 - 15:00", "15:00 - 16:00",
    "16:00 - 17:00", "17:00 - 18:00", "18:00 - 19:00", "19:00 - 20:00",
    "20:00 - 21:00", "21:00 - 22:00", "22:00 - 23:00"
  ];

  // 1. Render Time Column
  const timeCol = document.createElement('div');
  timeCol.className = 'availability-column time-column';
  
  const timeColHeader = document.createElement('div');
  timeColHeader.className = 'column-header';
  timeColHeader.textContent = state.language === 'th' ? 'เวลา' : 'Time';
  timeCol.appendChild(timeColHeader);

  timeSlots.forEach(slot => {
    const cell = document.createElement('div');
    cell.className = 'grid-cell time-cell';
    cell.textContent = slot.replace(/:/g, '.');
    timeCol.appendChild(cell);
  });
  container.appendChild(timeCol);

  // 2. Render Day Columns
  days.forEach(dayDate => {
    const col = document.createElement('div');
    col.className = 'availability-column';
    
    const dayNum = dayDate.getDay();
    const isWeekend = (dayNum === 0 || dayNum === 6);
    if (isWeekend) {
      col.classList.add('weekend-column');
    }

    const dateStr = formatDateString(dayDate);
    const selectedDateStr = formatDateString(state.selectedDate);
    if (dateStr === selectedDateStr) {
      col.classList.add('highlight-column');
    }

    const dayName = dayDate.toLocaleString(state.language === 'th' ? 'th-TH' : 'en-US', { weekday: 'short' });
    const dateFormatted = `${String(dayDate.getDate()).padStart(2, '0')}-${String(dayDate.getMonth() + 1).padStart(2, '0')}-${String(getGregorianYear(dayDate)).slice(-2)}`;

    const header = document.createElement('div');
    header.className = 'column-header';
    header.innerHTML = `${dayName}<br><span class="date-sub">${dateFormatted}</span>`;
    col.appendChild(header);

    timeSlots.forEach(slot => {
      // Check if this time slot is in the past for this day
      const isPast = checkIfSlotIsPast(dayDate, slot);
      
      const cell = document.createElement('div');
      cell.className = 'grid-cell';

      if (isPast) {
        // Render as empty/blank slot if in the past
        cell.classList.add('empty-cell');
      } else {
        const isBooked = state.bookings.some(b => isSameDate(b.date, dateStr) && isSameSlot(b.slot, slot));
        if (isBooked) {
          cell.classList.add('booked-cell');
          cell.innerHTML = `
            <i class="fa-solid fa-lock"></i>
            <span>BOOKED</span>
          `;
        } else {
          cell.classList.add('available-cell');
          cell.innerHTML = `
            <span>AVAILABLE</span>
          `;
        }
      }
      col.appendChild(cell);
    });

    container.appendChild(col);
  });
}

// Helper: Check if slot is in the past
function checkIfSlotIsPast(dayDate, slot) {
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const checkDate = new Date(dayDate);
  checkDate.setHours(0,0,0,0);
  
  if (checkDate < today) return true;
  if (checkDate > today) return false;
  
  // If today, compare the slot start time with current hour
  const startHourStr = slot.split(' - ')[0]; // "08:00"
  const startHour = parseInt(startHourStr.split(':')[0], 10);
  
  const currentHour = new Date().getHours();
  return startHour <= currentHour;
}

// Start application safely whether DOM is loading or already ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

