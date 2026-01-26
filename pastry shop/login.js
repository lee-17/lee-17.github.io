document.getElementById("LoginStatik").addEventListener("submit", function(event) {
    event.preventDefault();

    const enteredEmail = document.getElementById("email").value;
    const enteredPassword = document.getElementById("password").value;

    const storedEmail = localStorage.getItem("email");
    const storedPassword = localStorage.getItem("password");

    if (enteredEmail === storedEmail && enteredPassword === storedPassword) {
        document.getElementById("message").textContent = "Login successful!";
        window.location.href = "profile.html"; 
    } else {
        document.getElementById("message").textContent =
            "Invalid email or password. Please try again.";
    }
});
