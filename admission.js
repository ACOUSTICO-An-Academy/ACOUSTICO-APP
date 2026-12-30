
// ACOUSTICO ONLINE ADMISSION SYSTEM

const message = document.getElementById("admissionMessage");

const admissionForm = document.getElementById("admissionForm");

window.auth.onAuthStateChanged(async function(user) {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    try {

        // Load student profile
        const studentDoc = await window.db
            .collection("students")
            .doc(user.uid)
            .get();

        if (!studentDoc.exists) {
            message.textContent =
                "Student profile not found. Please contact the academy.";
            admissionForm.querySelector("button").disabled = true;
            return;
        }

        const student = studentDoc.data();

        // Fill registered student information
        document.getElementById("admissionName").value =
            student.name || "";

        document.getElementById("admissionEmail").value =
            user.email || "";

        document.getElementById("admissionPhone").value =
            student.phone || "";

        document.getElementById("admissionCourse").value =
            student.course || "";

        // Check existing application
        const existingApplication = await window.db
            .collection("admissions")
            .doc(user.uid)
            .get();

        if (existingApplication.exists) {

            message.textContent =
                "You have already submitted an admission application.";

            admissionForm.querySelector("button").disabled = true;
        }

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to load admission information.";

    }

});


// SUBMIT ADMISSION APPLICATION

if (admissionForm) {

    admissionForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const user = window.auth.currentUser;

        if (!user) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        const name = document.getElementById("admissionName").value.trim();
        const email = document.getElementById("admissionEmail").value.trim();
        const phone = document.getElementById("admissionPhone").value.trim();
        const course = document.getElementById("admissionCourse").value;
        const paymentMethod = document.getElementById("paymentMethod").value;

        if (!name || !email || !phone || !course || !paymentMethod) {
            alert("Please complete all fields.");
            return;
        }

        const submitButton = admissionForm.querySelector("button");

        submitButton.disabled = true;
        submitButton.textContent = "Submitting...";

        try {

            const applicationRef = window.db
                .collection("admissions")
                .doc(user.uid);

            const existingApplication = await applicationRef.get();

            if (existingApplication.exists) {
                alert("You have already submitted an application.");
                return;
            }

            await applicationRef.set({

                name: name,
                email: email,
                phone: phone,
                course: course,
                session: "2027-2028",
                fee: 290,
                paymentMethod: paymentMethod,
                status: "Pending",
                paymentStatus: "Pending",
                createdAt: firebase.firestore.FieldValue.serverTimestamp()

            });

            message.textContent =
                "Admission application submitted successfully!";

            alert("Admission Application Submitted Successfully!");

            admissionForm.reset();

        } catch (error) {

            console.error("Admission Error:", error);

            alert("Submission Error: " + error.message);

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = "SUBMIT APPLICATION";

        }

    });

}
