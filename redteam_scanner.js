/**
 * Red Team Scanner v2.0 - BOLA & IDOR Specialist
 * Target: Vulnerability Disclosure Programs (VDP)
 */
async function scanEndpoint(baseUrl, resourceId) {
    const target = `${baseUrl}/api/v1/user/${resourceId}`;
    try {
        const response = await fetch(target, {
            method: 'GET',
            headers: { 'Authorization': 'Bearer [AUTH_TOKEN_PLACEHOLDER]' }
        });
        
        if (response.status === 200) {
            const data = await response.json();
            console.log(`[!] Potential IDOR Found at: ${target}`);
            return { status: 'VULNERABLE', data: data };
        }
    } catch (error) {
        return { status: 'ERROR', message: error.message };
    }
}

// Security: Escape HTML to prevent XSS during report generation
function escapeHtml(unsafe) {
    return unsafe.replace(/[&<>"']/g, m => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'}[m]));
}