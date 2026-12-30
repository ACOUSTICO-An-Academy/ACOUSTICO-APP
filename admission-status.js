
// ACOUSTICO ADMISSION STATUS SYSTEM

window.auth.onAuthStateChanged(async function(user) {

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    const message = document.getElementById("statusMessage");

    try {

        const applicationDoc = await window.db
            .collection("admissions")
            .doc(user.uid)
            .get();

        if (!applicationDoc.exists) {

            message.textContent =
                "No admission application found.";

            document.getElementById("statusName").textContent = "—";
            document.getElementById("statusCourse").textContent = "—";
            document.getElementById("statusSession").textContent = "—";
            document.getElementById("statusFee").textContent = "—";
            document.getElementById("statusPaymentMethod").textContent = "—";
            document.getElementById("admissionStatus").textContent = "Not Submitted";
            document.getElementById("paymentStatus").textContent = "Not Submitted";

            return;
        }

        const application = applicationDoc.data();

        document.getElementById("statusName").textContent =
            application.name || "Not available";

        document.getElementById("statusCourse").textContent =
            application.course || "Not available";

        document.getElementById("statusSession").textContent =
            application.session || "Not available";

        document.getElementById("statusFee").textContent =
            "₹" + (application.fee || 0);

        document.getElementById("statusPaymentMethod").textContent =
            application.paymentMethod || "Not available";

        document.getElementById("admissionStatus").textContent =
            application.status || "Pending";

        document.getElementById("paymentStatus").textContent =
            application.paymentStatus || "Pending";

        message.textContent =
            "Your admission application details are shown below.";

    } catch (error) {

        console.error("Admission Status Error:", error);

        message.textContent =
            "Unable to load admission status. Please try again.";

    }

});
