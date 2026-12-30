
// ACOUSTICO STUDENT PROFILE

window.auth.onAuthStateChanged(async function(user) {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    const message = document.getElementById("profileMessage");

    try {

        const studentDoc = await window.db
            .collection("students")
            .doc(user.uid)
            .get();

        if (!studentDoc.exists) {

            message.textContent =
                "Student profile information not found.";

            return;
        }

        const student = studentDoc.data();

        document.getElementById("profileName").textContent =
            student.name || "Not available";

        document.getElementById("profileEmail").textContent =
            student.email || user.email || "Not available";

        document.getElementById("profilePhone").textContent =
            student.phone || "Not available";

        document.getElementById("profileCourse").textContent =
            student.course || "Not available";

        document.getElementById("profileSession").textContent =
            student.session || "Not available";

        message.textContent = "Profile loaded successfully!";

    } catch (error) {

        console.error("Profile Error:", error);

        message.textContent =
            "Unable to load profile. Please try again.";

    }

});
