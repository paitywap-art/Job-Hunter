// REGISTER USER
function registerUser() {

    let firstName = document.getElementById("regFirstName").value;
    let middleName = document.getElementById("regMiddleName").value;
    let lastName = document.getElementById("regLastName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    // Save in localStorage
    localStorage.setItem("userFirstName", firstName);
    localStorage.setItem("userMiddleName", middleName);
    localStorage.setItem("userLastName", lastName);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPassword", password);

    alert("Registration successful!");
    window.location.href = "login.html";
}

// LOGIN USER
function loginUser() {
    let email = document.getElementById("loginEmail").value;
    let password = document.getElementById("loginPassword").value;

    let storedEmail = localStorage.getItem("userEmail");
    let storedPassword = localStorage.getItem("userPassword");

    if (email === storedEmail && password === storedPassword) {
        alert("Login successful!");
        window.location.href = "index.html";
    } else {
        alert("Invalid email or password");
    }
}
