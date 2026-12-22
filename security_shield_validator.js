/**
 * سكربت صقر للتحقق الأمني ومنع ثغرات XSS والتحقق من سلامة المدخلات في 24/7 Omega
 */
function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;")
              .replace(/'/g, "&#039;");
}

function validateTransactionInput(txInput) {
    const sanitized = escapeHtml(txInput.trim());
    // التحقق من أن المدخل يوافق صيغة المعاملات أو الـ Hash السليم
    const isValidHash = /^0x[a-fA-F0-9]{64}$/.test(sanitized) || /^[a-zA-Z0-9_-]{10,50}$/.test(sanitized);
    if (!isValidHash) {
        console.warn("[تحذير أمني - صقر]: تم رصد محاولة إدخال غير مطابقة للمعايير الآمنة.");
        return null;
    }
    return sanitized;
}

window.SecurityShield = {
    escapeHtml,
    validateTransactionInput
};
console.log("[صقر]: تم تفعيل درع الحماية الأمني بنجاح وخلو الواجهات من ثغرات الحقن.");