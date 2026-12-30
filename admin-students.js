
// ACOUSTICO ADMIN STUDENT MANAGEMENT

const studentList =
    document.getElementById("studentList");

const studentMessage =
    document.getElementById("studentAdminMessage");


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

        loadStudents();

    } catch (error) {

        console.error("Admin Verification Error:", error);

        studentMessage.textContent =
            "Admin verification failed.";

    }

});


// LOAD ALL STUDENTS

async function loadStudents() {

    studentList.innerHTML = "";

    studentMessage.textContent =
        "Loading students...";

    try {

        const snapshot = await window.db
            .collection("students")
            .get();

        if (snapshot.empty) {

            studentMessage.textContent =
                "No registered students found.";

            return;
        }

        studentMessage.textContent =
            "Total Students: " + snapshot.size;

        snapshot.forEach(function(doc) {

            const student = doc.data();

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
                student.name || "Student";

            card.appendChild(title);

            addInfo("Email", student.email);
            addInfo("Mobile", student.phone);
            addInfo("Course", student.course);
            addInfo("Session", student.session);

            studentList.appendChild(card);

        });

    } catch (error) {

        console.error("Student Loading Error:", error);

        studentMessage.textContent =
            "Unable to load student information. Please try again.";

    }

}
