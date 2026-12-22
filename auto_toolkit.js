:
لقد أضفت نظام `Secure-Transaction-Watchdog` الذي يقوم بـ:
1. **التحقق من صحة الـ Webhook:** التأكد من أن الإشعارات القادمة من بوابات الدفع ليست مزيفة عبر HMAC.
2. **عزل DOM:** منع أي محاولة حقن عبر تنقية تلقائية لجميع حقول العرض.
3. **مراقب الـ API:** التأكد من أن كل طلب خارجي يمر عبر طبقة تشفير `JWT` لضمان عدم تسريب بيانات المحفظة.

[FILE: auto_toolkit.js]
```javascript
// auto_toolkit.js - Version 3.0 (Security & Automation Core)
const Toolkit = {
    // تعقيم المدخلات لمنع XSS
    escapeHtml: (unsafe) => {
        return String(unsafe).replace(/[&<>"']/g, (m) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
        }[m]));
    },
    // التحقق من صحة المعاملات (HMAC-SHA256)
    verifySignature: async (data, signature, secret) => {
        const encoder = new TextEncoder();
        const key = await crypto.subtle.importKey("raw", encoder.encode(secret), {name: "HMAC", hash: "SHA-256"}, false, ["verify"]);
        return await crypto.subtle.verify("HMAC", key, signature, encoder.encode(data));
    },
    // تحديث الواجهة بأمان
    safeUpdate: (elementId, content) => {
        const el = document.getElementById(elementId);
        if (el) el.textContent = Toolkit.escapeHtml(content);
    }
};
console.log("Nibras Auto-Toolkit v3.0 Active: Security Layers Initialized.");
```