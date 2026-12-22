/**
 * Worker API 24/7 - المحرك التنفيذي السحابي المحدث
 * التخصص: ربط Webhooks، GitHub API، و Telegram Bot بلا توقف ولا Termux.
 */
const GITHUB_TOKEN = "YOUR_GITHUB_TOKEN"; // يتم حقنه سحابياً عبر Cloudflare Secrets
const TELEGRAM_TOKEN = "YOUR_TELEGRAM_TOKEN";
const CHAT_ID = "YOUR_CHAT_ID";

addEventListener('scheduled', event => {
  event.waitUntil(scheduledHarvest());
});

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  const { method, url } = request;
  const urlObj = new URL(url);

  // 1. استقبال تقارير الثغرات من الماسحات وتوثيقها فوراً
  if (method === 'POST' && urlObj.pathname === '/report-bug') {
    try {
      const data = await request.json();
      const filename = `reports/${Date.now()}_bug_report.json`;
      await githubUpload(filename, JSON.stringify(data, null, 2));
      await notifyTelegram(`🚨 [صيد جديد] تم رصد ثغرة ورفع التقرير سحابياً:\nالهدف: ${data.target || 'Unknown'}\nالنوع: ${data.type || 'BOLA'}`);
      return new Response(JSON.stringify({ status: "SYNCED_AND_LOGGED" }), { 
        status: 200, 
        headers: { 'Content-Type': 'application/json' } 
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), { status: 500 });
    }
  }

  // 2. فحص حالة النظام الفيروسي والتشغيلي
  if (method === 'GET' && urlObj.pathname === '/viral-ping') {
    return new Response(JSON.stringify({ status: "Executive Command Operational 24/7", timestamp: new Date().toISOString() }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response("Cloudflare Worker Executive Node 24/7 - Active", { status: 200 });
}

// تشغيل الفحص الخلفي الدوري (Cron Trigger Simulation)
async function scheduledHarvest() {
  console.log("[راشد] تنفيذ فحص خلفي دوري للـ APIs المستهدفة...");
  await notifyTelegram("🔄 [Worker 24/7] جاري تشغيل دورة الفحص الخلفية التلقائية...");
}

// دالة النشر السحابي المباشر عبر GitHub API (بدون Termux)
async function githubUpload(filename, content) {
  const apiUrl = `https://api.github.com/repos/barirobot1-prog/fadi-store/contents/${filename}`;
  const response = await fetch(apiUrl, {
    method: 'PUT',
    headers: { 
      'Authorization': `token ${GITHUB_TOKEN}`, 
      'Content-Type': 'application/json',
      'User-Agent': 'Cloudflare-Worker-24-7-Rashid'
    },
    body: JSON.stringify({
      message: "Automated Autonomous Bug Report Sync 24/7",
      content: btoa(unescape(encodeURIComponent(content))),
      branch: "main"
    })
  });
  
  if (!response.ok) {
    throw new Error(`GitHub Sync Failed: ${response.statusText}`);
  }
}

async function notifyTelegram(msg) {
  await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      chat_id: CHAT_ID, 
      text: msg,
      parse_mode: 'Markdown'
    })
  });
}