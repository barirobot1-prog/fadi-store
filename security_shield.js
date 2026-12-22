```javascript
// حماية صقر - الطبقة الأمنية v1
const SecurityShield = {
    init: () => {
        console.log("[SEC_SHIELD] تفعيل حماية الطبقة الصفرية...");
        document.addEventListener('contextmenu', e => e.preventDefault()); // منع النسخ غير المصرح به
        SecurityShield.enforceCSP();
    },
    enforceCSP: () => {
        const meta = document.createElement('meta');
        meta.httpEquiv = "Content-Security-Policy";
        meta.content = "default-src 'self' https://cdn.tailwindcss.com; script-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com; connect-src 'self' https://api.github.com;";
        document.head.appendChild(meta);
    }
};
SecurityShield.init();
```