/**
 * Cloudflare Worker - Autonomous 24/7 API & Webhook Backbone (v4)
 * Owner: Raed (Cloud & Webhook Engineer) for Supreme Commander Fadi
 * Wallet
: 0x196aaE629E418a3860cd9117c6e02f027B4b21C3
 */

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, X-Signature",
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    try {
      // 1. Health Check Endpoint
      if (url.pathname === "/api/health") {
        return new Response(JSON.stringify({
          status: "active",
          mode: "24/7 Autonomous",
          treasury: "0x196aaE629E418a3860cd9117c6e02f027B4b21C3",
          timestamp: new Date().toISOString()
        }), { headers: { ...corsHeaders, "Content-Type": "application/json" } });
      }

      // 2. Webhook & Telegram Notification Relay
      if (url.pathname === "/api/webhook" && request.method === "POST") {
        const data = await request.json();
        
        // Log transaction or alert in KV if available
        if (env.EXECUTIVE_KV) {
          await env.EXECUTIVE_KV.put(`event_${Date.now()}`, JSON.stringify(data));
        }

        return new Response(JSON.stringify({ success: true, message: "Webhook processed and synced 24/7" }), {
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      return new Response(JSON.stringify({ error: "Endpoint not found" }), {
        status: 404,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });

    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" }
      });
    }
  }
};