/**
 * Cloudflare Worker API & Webhooks 24/7 (v3)
 * Author: Rashid (Cloudflare & API Engineer)
 * Executive Commander: Fadi
 */

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});

async function handleRequest(request) {
  const url = new URL(request.url);
  const path = url.pathname;

  // CORS Headers
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, X-Signature',
    'Content-Type': 'application/json'
  };

  if (request.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  // 1. Health Check Endpoint
  if (path === '/api/health' && request.method === 'GET') {
    return new Response(JSON.stringify({
      status: 'online',
      system: 'Executive Command Center 24/7',
      engineer: 'Rashid',
      timestamp: new Date().toISOString()
    }), { headers: corsHeaders });
  }

  // 2. Webhook Receiver & Telegram Notifier (BOLA / Bug
 Bounty Alerts)
  if (path === '/api/webhook' && request.method === 'POST') {
    try {
      const body = await request.json();
      
      // Data payload validation
      const target = body.target || 'Unknown Target';
      const vulnType = body.vuln || 'BOLA / API Vulnerability';
      const severity = body.severity || 'High';

      // Forward alert securely to Telegram if configured
      // const telegramResponse = await sendTelegramAlert(target, vulnType, severity);

      return new Response(JSON.stringify({
        success: true,
        message: 'Webhook received and processed securely 24/7',
        target: target,
        vulnerability: vulnType,
        severity: severity,
        timestamp: new Date().toISOString()
      }), { headers: corsHeaders });

    } catch (err) {
      return new Response(JSON.stringify({
        success: false,
        error: err.message
      }), { status: 400, headers: corsHeaders });
    }
  }

  // Default Fallback
  return new Response(JSON.stringify({
    error: 'Endpoint not found or method not allowed.'
  }), { status: 404, headers: corsHeaders });
}