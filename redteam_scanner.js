```javascript
// Red Team Scanner v2.0 - Developed by عاصف
// Focus: BOLA & Mass Assignment Detection
const scanBOLA = async (targetEndpoint, idList) => {
    console.log(`[!] Starting BOLA Scan on: ${targetEndpoint}`);
    for (let id of idList) {
        try {
            const response = await fetch(`${targetEndpoint}/${id}`);
            const data = await response.json();
            if (response.status === 200 && data.owner_id !== id) {
                console.log(`[!!!] BOLA VULNERABILITY FOUND: ID ${id} leaked data of another user.`);
                return { status: 'vulnerable', target: `${targetEndpoint}/${id}` };
            }
        } catch (e) {
            console.error(`[-] Error testing ID ${id}: ${e.message}`);
        }
    }
    return { status: 'secure' };
};

// Auto-triggering the scan on target
// scanBOLA('https://api.target.com/v1/user', [1001, 1002, 1003]);
```