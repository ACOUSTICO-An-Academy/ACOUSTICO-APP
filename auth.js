
// ACOUSTICO - Firebase Authentication

// STUDENT REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("studentName").value.trim();
        const email = document.getElementById("studentEmail").value.trim();
        const phone = document.getElementById("studentPhone").value.trim();
        const course = document.getElementById("studentCourse").value;
        const password = document.getElementById("studentPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        if (!name || !email || !phone || !course) {
            alert("Please complete all fields.");
            return;
        }

        try {
            const result = await window.auth.createUserWithEmailAndPassword(email, password);

            
await result.user.updateProfile({
    displayName: name
});

// Save Student Profile in Firestore

await window.db.collection("students")
    .doc(result.user.uid)
    .set({
        name: name,
        email: email,
        phone: phone,
        course: course,
        session: "2027-2028"
    });

console.log("Student Profile Saved Successfully!");


            alert("Registration successful! Welcome to ACOUSTICO.");

            window.location.href = "index.html";

        } catch (error) {
            alert("Registration Error: " + error.message);
        }
    });
}


// STUDENT LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim();
        const password = document.getElementById("loginPassword").value;

        try {
            await window.auth.signInWithEmailAndPassword(email, password);

            alert("Login successful!");

window.location.href = "student-dashboard.html";

        } catch (error) {
            alert("Login Error: " + error.message);
        }
    });
}
