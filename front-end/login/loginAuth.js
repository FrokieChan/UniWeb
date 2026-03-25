// LOG IN function triggered by login page
function loginUser() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    // Dummy check – replace with your real validation later
    if (email.trim() === "" || password.trim() === "") {
        alert("Please enter your email and password.");
        return;
    }

    // Save token + email
    localStorage.setItem("token", "logged-in-token");
    localStorage.setItem("email", email);
    alert("logged in with "+ email)

    updateNavbar();

    // Redirect after login (optional)
    window.location.href = "../Cleaning/cleaning.html"; 
}


// UPDATE NAVBAR ON EVERY PAGE
function updateNavbar() {
    const token = localStorage.getItem("token");
    const authBtn = document.getElementById("auth-btn");

    if (!authBtn) return;

    if (token) {
        // If logged in → show Logout
        authBtn.textContent = "Logout";
        authBtn.href = "#";
        authBtn.onclick = logoutUser;
    } else {
        // If logged out → show Login
        authBtn.textContent = "Login";
        authBtn.onclick = null;
    }
}


// LOG OUT FUNCTION
function logoutUser() {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    updateNavbar();
    window.location.reload(); // refresh page to apply changes
}


// Call on every page load
document.addEventListener("DOMContentLoaded", updateNavbar);
