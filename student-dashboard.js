
// ACOUSTICO STUDENT DASHBOARD

// CHECK STUDENT LOGIN STATUS

window.auth.onAuthStateChanged(function(user) {

    if (user) {

        // Display Student Name
        document.getElementById("studentName").textContent =
            user.displayName || "Student";

        // Display Student Email
        document.getElementById("studentEmail").textContent =
            user.email || "";

    } else {

        // If not logged in, go to Login Page
        window.location.href = "login.html";

    }

});


// STUDENT LOGOUT

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", async function() {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) {
            return;
        }

        try {

            await window.auth.signOut();

            alert("Logout successful!");

            window.location.href = "login.html";

        } catch (error) {

            alert("Logout Error: " + error.message);

        }

    });

}
