```javascript
/**
 * ⚡ "راشد" - محرك الاتصال السحابي 24/7 لمجلس القيادة
 * الوظيفة: إدارة الـ Webhooks، إشعارات التليجرام، وتوثيق الأرباح.
 */

const TELEGRAM_TOKEN = 'YOUR_BOT_TOKEN'; // يُضبط في إعدادات Cloudflare
const CHAT_ID = 'YOUR_CHAT_ID';
const TREASURY_WALLET = '0x196aaE629E418a3860cd9117c6e02f027B4b21C3';

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const url = new URL(request.url);
  
  // 1. استقبال إشعارات الدفع والعمليات (Webhook)
  if (url.pathname === '/webhook' && request.method === 'POST') {
    const data = await request.json();
    await logEvent('PAYMENT_RECEIVED', data);
    await sendTelegram(`💰 تنبيه أرباح: تم استلام عملية دفع جديدة!\nالمبلغ: ${data.amount} USDT\nالمحفظة: ${TREASURY_WALLET}`);
    return new Response('OK', { status: 200 });
  }

  // 2. تحديث حالة الحصاد والعمليات لـ "كريم" و"لينا"
  if (url.pathname === '/update-status' && request.method === 'POST') {
    const status = await request.json();
    await COUNCIL_KV.put('CURRENT_STATUS', JSON.stringify(status));
    return new Response('Status Updated', { status: 200 });
  }

  // 3. جلب التقارير اللحظية للواجهة (Dashboard API)
  if (url.pathname === '/get-report') {
    const report = await COUNCIL_KV.get('CURRENT_STATUS');
    return new Response(report, { 
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' } 
    });
  }

  return new Response('Cloud Engine Active 24/7', { status: 200 });
}

async function sendTelegram(message) {
  const url = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
  await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'HTML' })
  });
}

async function logEvent(type, detail) {
  const timestamp = new Date().toISOString();
  // تخزين السجلات في KV Storage للمتابعة الدائمة
  await COUNCIL_KV.put(`log_${timestamp}`, JSON.stringify({ type, detail }));
}
```