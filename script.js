// Wait for the DOM to be fully loaded
document.addEventListener("DOMContentLoaded", () => {
    
    // --- Get Elements (Buttons) ---
    const adminLoginBtn = document.getElementById('adminLoginBtn');
    const adminRegisterBtn = document.getElementById('adminRegisterBtn');
    const tenantLoginBtn = document.getElementById('tenantLoginBtn');
    const tenantHelpBtn = document.getElementById('tenantHelpBtn');
    const supportBtn = document.getElementById('supportBtn');

    // --- Add Event Listeners (Navigation Logic) ---

    // 1. Admin Login Page par bhejein
    if (adminLoginBtn) {
        adminLoginBtn.addEventListener('click', () => {
            console.log("Navigating to Admin Login...");
            window.location.href = 'admin-login.html'; 
        });
    }

    // 2. Admin Register Page par bhejein
    if (adminRegisterBtn) {
        adminRegisterBtn.addEventListener('click', () => {
            console.log("Navigating to Admin Register...");
            window.location.href = 'admin-register.html';
        });
    }

    // 3. Tenant Login Page par bhejein
    if (tenantLoginBtn) {
        tenantLoginBtn.addEventListener('click', () => {
            console.log("Navigating to Tenant Login...");
            window.location.href = 'tenant-login.html';
        });
    }

    // 4. Tenant Help Button
    if (tenantHelpBtn) {
        tenantHelpBtn.addEventListener('click', () => {
            alert('Please contact your property admin for tenant portal access.');
        });
    }
    
    // 5. Support Button
    if (supportBtn) {
        supportBtn.addEventListener('click', () => {
            window.open('mailto:support@propertyhub.com', '_blank');
        });
    }
});