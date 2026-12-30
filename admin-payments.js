
// ACOUSTICO ADMIN PAYMENT MANAGEMENT

const paymentList =
    document.getElementById("paymentList");

const paymentMessage =
    document.getElementById("paymentAdminMessage");

// VERIFY ADMIN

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

        loadPayments();

    } catch (error) {

        console.error("Admin Verification Error:", error);

        paymentMessage.textContent =
            "Admin verification failed.";

    }

});

// LOAD ALL PAYMENTS

async function loadPayments() {

    paymentList.innerHTML = "";

    paymentMessage.textContent =
        "Loading payments...";

    try {

        const snapshot = await window.db
            .collection("admissions")
            .get();

        if (snapshot.empty) {

            paymentMessage.textContent =
                "No payment records found.";

            return;
        }

        paymentMessage.textContent =
            "Total Payment Records: " + snapshot.size;

        snapshot.forEach(function(doc) {

            const payment = doc.data();

            const card = document.createElement("div");
            card.className = "dashboard-card";

            function addInfo(label, value) {

                const p = document.createElement("p");

                p.textContent =
                    label + ": " + (value || "Not available");

                card.appendChild(p);

            }

            const title = document.createElement("h3");

            title.textContent =
                payment.name || "Student";

            card.appendChild(title);

            addInfo("Email", payment.email);
            addInfo("Mobile", payment.phone);
            addInfo("Course", payment.course);
            addInfo("Session", payment.session);
            addInfo("Admission Fee", "₹" + payment.fee);
            addInfo("Payment Method", payment.paymentMethod);
            addInfo("Payment Status", payment.paymentStatus);

            // CASH PAYMENT: MARK AS PAID

            if (
                payment.paymentMethod === "Cash" &&
                payment.paymentStatus !== "Paid"
            ) {

                const paidButton =
                    document.createElement("button");

                paidButton.textContent = "MARK AS PAID";

                paidButton.addEventListener("click", function() {

                    markCashAsPaid(doc.id);

                });

                card.appendChild(paidButton);

            }

            paymentList.appendChild(card);

        });

    } catch (error) {

        console.error("Payment Loading Error:", error);

        paymentMessage.textContent =
            "Unable to load payment records.";

    }

}

// MARK CASH PAYMENT AS PAID

async function markCashAsPaid(userId) {

    const confirmation = confirm(
        "Confirm that you have received ₹290 in cash?"
    );

    if (!confirmation) return;

    try {

        await window.db
            .collection("admissions")
            .doc(userId)
            .update({
                paymentStatus: "Paid"
            });

        alert("Cash payment marked as Paid successfully!");

        loadPayments();

    } catch (error) {

        console.error("Payment Update Error:", error);

        alert(
            "Unable to update payment: " + error.message
        );

    }

}
