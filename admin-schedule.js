
// ACOUSTICO ADMIN CLASS SCHEDULE MANAGEMENT

const scheduleForm =
    document.getElementById("scheduleForm");

const scheduleList =
    document.getElementById("scheduleList");

const scheduleMessage =
    document.getElementById("scheduleMessage");

const saveButton =
    document.getElementById("saveScheduleButton");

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

        loadSchedules();

    } catch (error) {

        console.error(error);

        scheduleMessage.textContent =
            "Admin verification failed.";

    }

});

// SAVE NEW CLASS SCHEDULE

scheduleForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const course =
        document.getElementById("scheduleCourse").value;

    const day =
        document.getElementById("scheduleDay").value;

    const time =
        document.getElementById("scheduleTime").value.trim();

    const teacher =
        document.getElementById("scheduleTeacher").value.trim();

    const room =
        document.getElementById("scheduleRoom").value.trim();

    saveButton.disabled = true;
    saveButton.textContent = "SAVING...";

    try {

        await window.db.collection("schedules").add({

            course: course,
            day: day,
            time: time,
            teacher: teacher,
            room: room,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()

        });

        scheduleMessage.textContent =
            "Class schedule saved successfully!";

        scheduleForm.reset();

        loadSchedules();

    } catch (error) {

        console.error("Schedule Save Error:", error);

        scheduleMessage.textContent =
            "Unable to save schedule. Please try again.";

    } finally {

        saveButton.disabled = false;
        saveButton.textContent = "SAVE CLASS SCHEDULE";

    }

});

// LOAD EXISTING SCHEDULES

async function loadSchedules() {

    scheduleList.innerHTML = "Loading schedules...";

    try {

        const snapshot = await window.db
            .collection("schedules")
            .get();

        scheduleList.innerHTML = "";

        if (snapshot.empty) {

            scheduleList.textContent =
                "No class schedules added yet.";

            return;
        }

        snapshot.forEach(function(doc) {

            const schedule = doc.data();

            const card = document.createElement("div");

            card.className = "dashboard-card";

            function addInfo(label, value) {

                const p = document.createElement("p");

                p.textContent =
                    label + ": " + (value || "Not available");

                card.appendChild(p);

            }

            const title = document.createElement("h3");

            title.textContent = schedule.course;

            card.appendChild(title);

            addInfo("Day", schedule.day);
            addInfo("Time", schedule.time);
            addInfo("Teacher", schedule.teacher);
            addInfo("Room", schedule.room);

            scheduleList.appendChild(card);

        });

    } catch (error) {

        console.error("Schedule Loading Error:", error);

        scheduleList.textContent =
            "Unable to load class schedules.";

    }

}
