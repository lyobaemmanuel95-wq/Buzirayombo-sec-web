
/* =========================================
   BUZIRAYOMBO SECONDARY SCHOOL
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. GENERAL SETTINGS
========================================= */

const USERS_KEY = "buzirayombo_users";
const STUDENTS_KEY = "buzirayombo_students";
const SESSION_KEY = "buzirayombo_session";


/* GET SAVED DATA */

function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY)) || [];
}

function getStudents() {
    return JSON.parse(localStorage.getItem(STUDENTS_KEY)) || [];
}


/* SAVE DATA */

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function saveStudents(students) {
    localStorage.setItem(STUDENTS_KEY, JSON.stringify(students));
}


/* DISPLAY MESSAGE */

function showMessage(elementId, message, success) {

    const element = document.getElementById(elementId);

    if (!element) return;

    element.textContent = message;

    element.style.color = success ? "green" : "red";
}


/* =========================================
   2. MOBILE NAVIGATION
========================================= */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", function() {

        navMenu.classList.toggle("active");

    });

    const navLinks = navMenu.querySelectorAll("a");

    navLinks.forEach(function(link) {

        link.addEventListener("click", function() {

            navMenu.classList.remove("active");

        });

    });

}


/* =========================================
   3. STUDENT REGISTRATION
========================================= */

const studentForm = document.getElementById("studentForm");

if (studentForm) {

    studentForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const student = {

            id: "STU" + Date.now(),

            fullName: document.getElementById("studentName").value.trim(),

            gender: document.getElementById("studentGender").value,

            dateOfBirth: document.getElementById("studentDOB").value,

            studentClass: document.getElementById("studentClass").value,

            parentName: document.getElementById("parentName").value.trim(),

            parentPhone: document.getElementById("parentPhone").value.trim(),

            previousSchool: document.getElementById("previousSchool").value.trim(),

            address: document.getElementById("studentAddress").value.trim(),

            registrationDate: new Date().toISOString()

        };


        if (!student.fullName || !student.parentName ||
            !student.parentPhone || !student.address) {

            showMessage(
                "studentMessage",
                "Please complete all required fields.",
                false
            );

            return;
        }


        const students = getStudents();

        students.push(student);

        saveStudents(students);

        showMessage(
            "studentMessage",
            "Student registration submitted successfully!",
            true
        );

        studentForm.reset();

    });

}


/* =========================================
   4. ACCOUNT REGISTRATION
========================================= */

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const fullName = document.getElementById("registerName").value.trim();

        const email = document.getElementById("registerEmail").value.trim().toLowerCase();

        const username = document.getElementById("registerUsername").value.trim();

        const password = document.getElementById("registerPassword").value;


        if (password.length < 8) {

            showMessage(
                "registerMessage",
                "Password must contain at least 8 characters.",
                false
            );

            return;
        }


        const users = getUsers();


        /* CHECK EXISTING USERNAME OR EMAIL */

        const existingUser = users.find(function(user) {

            return user.username.toLowerCase() === username.toLowerCase()
                || user.email.toLowerCase() === email;

        });


        if (existingUser) {

            showMessage(
                "registerMessage",
                "Username or email already exists.",
                false
            );

            return;
        }


        /* CHECK STUDENT REGISTRATION */

        const students = getStudents();

        const registeredStudent = students.find(function(student) {

            return student.fullName.toLowerCase() === fullName.toLowerCase();

        });


        if (!registeredStudent) {

            showMessage(
                "registerMessage",
                "Please complete Student Registration first using your registered full name.",
                false
            );

            return;
        }


        /* CREATE ACCOUNT */

        const newUser = {

            id: "USR" + Date.now(),

            fullName: fullName,

            email: email,

            username: username,

            password: password,

            studentId: registeredStudent.id,

            createdAt: new Date().toISOString()

        };


        users.push(newUser);

        saveUsers(users);


        showMessage(
            "registerMessage",
            "Account created successfully! You can now login.",
            true
        );

        registerForm.reset();

    });

}


/* =========================================
   5. STUDENT LOGIN
========================================= */

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const username = document.getElementById("loginUsername").value.trim();

        const password = document.getElementById("loginPassword").value;


        const users = getUsers();


        const user = users.find(function(account) {

            return account.username.toLowerCase() === username.toLowerCase()
                && account.password === password;

        });


        if (!user) {

            showMessage(
                "loginMessage",
                "Invalid username or password.",
                false
            );

            return;
        }


        /* SAVE LOGIN SESSION */

        const session = {

            userId: user.id,

            fullName: user.fullName,

            studentId: user.studentId,

            loginTime: new Date().toISOString()

        };


        localStorage.setItem(
            SESSION_KEY,
            JSON.stringify(session)
        );


        showMessage(
            "loginMessage",
            "Login successful!",
            true
        );


        loginForm.reset();


        /* OPEN DASHBOARD */

        showDashboard();

        document.getElementById("dashboard").scrollIntoView({
            behavior: "smooth"
        });

    });

}


/* =========================================
   6. SHOW STUDENT DASHBOARD
========================================= */

function showDashboard() {

    const dashboard = document.getElementById("dashboard");

    const accountSection = document.getElementById("account");

    const sessionData = localStorage.getItem(SESSION_KEY);


    if (!dashboard) return;


    if (sessionData) {

        const session = JSON.parse(sessionData);

        dashboard.style.display = "block";

        if (accountSection) {
            accountSection.style.display = "none";
        }

        document.getElementById("dashboardName").textContent =
            session.fullName;

    } else {

        dashboard.style.display = "none";

        if (accountSection) {
            accountSection.style.display = "block";
        }

    }

}


/* =========================================
   7. STUDENT LOGOUT
========================================= */

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {

    logoutButton.addEventListener("click", function() {

        localStorage.removeItem(SESSION_KEY);

        showDashboard();

        alert("You have logged out successfully.");

        window.location.href = "#home";

    });

}


/* =========================================
   8. INITIAL PAGE SETTINGS
========================================= */

document.addEventListener("DOMContentLoaded", function() {

    showDashboard();

});


/* =========================================
   END OF BUZIRAYOMBO WEBSITE SCRIPT
========================================= */
