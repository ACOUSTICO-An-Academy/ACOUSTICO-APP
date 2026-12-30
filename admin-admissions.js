
// ACOUSTICO ADMIN ADMISSION MANAGEMENT

const admissionList =
    document.getElementById("admissionList");

const adminMessage =
    document.getElementById("admissionAdminMessage");


// VERIFY ADMIN AND LOAD APPLICATIONS

window.auth.onAuthStateChanged(async function(user) {

    if (!user) {
        window.location.href = "admin-login.html";
        return;
    }

    try {

        const adminDoc = await window.db
            .collection("admins")
            .doc(user.uid)
            .get();

        if (!adminDoc.exists ||
            adminDoc.data().role !== "admin") {

            await window.auth.signOut();

            window.location.href = "admin-login.html";
            return;
        }

        loadApplications();

    } catch (error) {

        console.error(error);

        adminMessage.textContent =
            "Admin verification failed.";

    }

});


// LOAD ALL ADMISSION APPLICATIONS

async function loadApplications() {

    admissionList.innerHTML = "";

    adminMessage.textContent =
        "Loading applications...";

    try {

        const snapshot = await window.db
            .collection("admissions")
            .get();

        if (snapshot.empty) {

            adminMessage.textContent =
                "No admission applications found.";

            return;
        }

        adminMessage.textContent =
            "Total Applications: " + snapshot.size;

        snapshot.forEach(function(doc) {

            const application = doc.data();

            const card = document.createElement("div");
            card.className = "dashboard-card";

            function addInfo(label, value) {

                const p = document.createElement("p");
                p.textContent = label + ": " + (value || "Not available");

                card.appendChild(p);
            }

            const title = document.createElement("h3");
            title.textContent = application.name || "Student";
            card.appendChild(title);

            addInfo("Email", application.email);
            addInfo("Phone", application.phone);
            addInfo("Course", application.course);
            addInfo("Session", application.session);
            addInfo("Admission Fee", "₹" + application.fee);
            addInfo("Payment Method", application.paymentMethod);
            addInfo("Payment Status", application.paymentStatus);

            const status = document.createElement("p");
            status.textContent =
                "Admission Status: " + application.status;

            card.appendChild(status);

            if (application.status === "Pending") {

                const approveButton =
                    document.createElement("button");

                approveButton.textContent = "APPROVE";
                approveButton.addEventListener("click", function() {
                    updateAdmission(doc.id, "Approved");
                });

                card.appendChild(approveButton);

                const rejectButton =
                    document.createElement("button");

                rejectButton.textContent = "REJECT";
                rejectButton.style.marginTop = "10px";

                rejectButton.addEventListener("click", function() {
                    updateAdmission(doc.id, "Rejected");
                });

                card.appendChild(rejectButton);

            }

            admissionList.appendChild(card);

        });

    } catch (error) {

        console.error("Application Loading Error:", error);

        adminMessage.textContent =
            "Unable to load applications. Please try again.";

    }

}


// APPROVE OR REJECT APPLICATION

async function updateAdmission(userId, newStatus) {

    const confirmation = confirm(
        "Are you sure you want to " + newStatus + " this application?"
    );

    if (!confirmation) return;

    try {

        await window.db
            .collection("admissions")
            .doc(userId)
            .update({
                status: newStatus
            });

        alert("Admission " + newStatus + " successfully!");

        loadApplications();

    } catch (error) {

        console.error("Update Error:", error);

        alert("Unable to update admission: " + error.message);

    }

}
