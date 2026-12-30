
// ACOUSTICO ADMIN DASHBOARD

window.auth.onAuthStateChanged(async function(user) {

    if (!user) {
        window.location.href = "admin-login.html";
        return;
    }

    try {

        // VERIFY ADMIN IDENTITY

        const adminDoc = await window.db
            .collection("admins")
            .doc(user.uid)
            .get();

        if (!adminDoc.exists ||
            adminDoc.data().role !== "admin") {

            await window.auth.signOut();

            alert("Access Denied! Admin only.");

            window.location.href = "admin-login.html";
            return;
        }

        // LOAD STUDENT DATA

        const studentsSnapshot = await window.db
            .collection("students")
            .get();

        document.getElementById("totalStudents").textContent =
            studentsSnapshot.size;

        // LOAD ADMISSION DATA

        const admissionsSnapshot = await window.db
            .collection("admissions")
            .get();

        let approved = 0;
        let pending = 0;

        admissionsSnapshot.forEach(function(doc) {

            const application = doc.data();

            if (application.status === "Approved") {
                approved++;
            }

            if (application.status === "Pending") {
                pending++;
            }

        });

        document.getElementById("totalApplications").textContent =
            admissionsSnapshot.size;

        document.getElementById("approvedAdmissions").textContent =
            approved;

        document.getElementById("pendingAdmissions").textContent =
            pending;

    } catch (error) {

        console.error("Admin Dashboard Error:", error);

        alert("Unable to load Admin Dashboard. Please try again.");

    }

});


// ADMIN LOGOUT

const logoutButton =
    document.getElementById("adminLogoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", async function() {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) return;

        try {

            await window.auth.signOut();

            window.location.href = "admin-login.html";

        } catch (error) {

            alert("Logout Error: " + error.message);

        }

    });

}
