
// ACOUSTICO ADMIN CLASS SCHEDULE MANAGEMENT

const scheduleForm = document.getElementById("scheduleForm");
const scheduleList = document.getElementById("scheduleList");
const scheduleMessage = document.getElementById("scheduleMessage");
const saveButton = document.getElementById("saveScheduleButton");

let editingScheduleId = null;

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
        scheduleMessage.textContent = "Admin verification failed.";

    }

});

// ADD OR UPDATE SCHEDULE

scheduleForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const scheduleData = {
        course: document.getElementById("scheduleCourse").value,
        day: document.getElementById("scheduleDay").value,
        time: document.getElementById("scheduleTime").value.trim(),
        teacher: document.getElementById("scheduleTeacher").value.trim(),
        room: document.getElementById("scheduleRoom").value.trim()
    };

    saveButton.disabled = true;
    saveButton.textContent = "SAVING...";

    try {

        if (editingScheduleId) {

            await window.db.collection("schedules")
                .doc(editingScheduleId)
                .update(scheduleData);

            scheduleMessage.textContent =
                "Class schedule updated successfully!";

        } else {

            scheduleData.createdAt =
                firebase.firestore.FieldValue.serverTimestamp();

            await window.db.collection("schedules")
                .add(scheduleData);

            scheduleMessage.textContent =
                "Class schedule added successfully!";

        }

        scheduleForm.reset();
        editingScheduleId = null;

        saveButton.textContent = "SAVE CLASS SCHEDULE";

        loadSchedules();

    } catch (error) {

        console.error(error);

        scheduleMessage.textContent =
            "Unable to save schedule. Please try again.";

    } finally {

        saveButton.disabled = false;

        if (!editingScheduleId) {
            saveButton.textContent = "SAVE CLASS SCHEDULE";
        }

    }

});

// LOAD SCHEDULES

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
            title.textContent = schedule.course || "Class";
            card.appendChild(title);

            addInfo("Day", schedule.day);
            addInfo("Time", schedule.time);
            addInfo("Teacher", schedule.teacher);
            addInfo("Room", schedule.room);

            // EDIT BUTTON

            const editButton = document.createElement("button");

            editButton.textContent = "EDIT SCHEDULE";

            editButton.style.marginTop = "10px";

            editButton.addEventListener("click", function() {

                document.getElementById("scheduleCourse").value =
                    schedule.course || "";

                document.getElementById("scheduleDay").value =
                    schedule.day || "";

                document.getElementById("scheduleTime").value =
                    schedule.time || "";

                document.getElementById("scheduleTeacher").value =
                    schedule.teacher || "";

                document.getElementById("scheduleRoom").value =
                    schedule.room || "";

                editingScheduleId = doc.id;

                saveButton.textContent = "UPDATE CLASS SCHEDULE";

                scheduleMessage.textContent =
                    "Editing schedule. Make changes and press UPDATE.";

                scheduleForm.scrollIntoView({
                    behavior: "smooth"
                });

            });

            card.appendChild(editButton);

            // DELETE BUTTON

            const deleteButton = document.createElement("button");

            deleteButton.textContent = "DELETE SCHEDULE";
            deleteButton.style.marginTop = "10px";

            deleteButton.addEventListener("click", async function() {

                const confirmation = confirm(
                    "Are you sure you want to delete this class schedule?"
                );

                if (!confirmation) return;

                try {

                    await window.db.collection("schedules")
                        .doc(doc.id)
                        .delete();

                    scheduleMessage.textContent =
                        "Schedule deleted successfully!";

                    if (editingScheduleId === doc.id) {
                        scheduleForm.reset();
                        editingScheduleId = null;
                        saveButton.textContent = "SAVE CLASS SCHEDULE";
                    }

                    loadSchedules();

                } catch (error) {

                    console.error(error);

                    alert("Unable to delete schedule.");

                }

            });

            card.appendChild(deleteButton);

            scheduleList.appendChild(card);

        });

    } catch (error) {

        console.error(error);

        scheduleList.textContent =
            "Unable to load class schedules.";

    }

}
