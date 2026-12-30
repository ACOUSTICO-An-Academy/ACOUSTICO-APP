
// ACOUSTICO ADMIN LOGIN SYSTEM

// Replace this with your actual Admin UID
const ADMIN_UID = "mytaWYitR0TSKFEpLKHReBTvPp23";

const adminLoginForm =
    document.getElementById("adminLoginForm");

const adminLoginMessage =
    document.getElementById("adminLoginMessage");

adminLoginForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const email =
        document.getElementById("adminEmail").value.trim();

    const password =
        document.getElementById("adminPassword").value;

    const button = adminLoginForm.querySelector("button");

    button.disabled = true;
    button.textContent = "LOGGING IN...";

    try {

        const result = await window.auth
            .signInWithEmailAndPassword(email, password);

        if (result.user.uid !== ADMIN_UID) {

            await window.auth.signOut();

            adminLoginMessage.textContent =
                "Access denied. You are not an authorized Admin.";

            return;
        }

        adminLoginMessage.textContent =
            "Admin login successful!";

        window.location.href = "admin-dashboard.html";

    } catch (error) {

        console.error("Admin Login Error:", error);

        adminLoginMessage.textContent =
            "Login failed. Please check your Email and Password.";

    } finally {

        button.disabled = false;
        button.textContent = "ADMIN LOGIN";

    }

});
