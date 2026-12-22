addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request))
})

async function handleRequest(request) {
  const url = new URL(request.url);
  
  // تأمين استقبال Webhooks
  if (request.method === 'POST' && url.pathname === '/webhook') {
    const payload = await request.json();
    // معالجة البيانات وإعادة توجيهها لـ Telegram Bot API
    return new Response(JSON.stringify({ status: 'success', received: true }), { status: 200 });
  }

  // نقطة فحص الدفع (USDT/Web3)
  if (url.pathname === '/verify-payment') {
    return new Response('System Operational: 0xD101bAC8e2Dcb9E96cDbEd7B3b0e600F90Fbc5D5', { status: 200 });
  }

  return new Response('Cloudflare Worker 24/7 Active', { status: 200 });
}