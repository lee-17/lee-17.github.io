document.getElementById("SignupStatik").addEventListener("submit", function(event) {
    event.preventDefault();

    const firstName = document.getElementById("firstname").value;
    const lastName = document.getElementById("lastname").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("entpassword").value;
    const confirmPassword = document.getElementById("conpassword").value;
    const mobile = document.getElementById("mobile").value;
    const address = document.getElementById("address").value;

    if (password !== confirmPassword) {
        document.getElementById("message").textContent =
            "Passwords do not match. Please try again.";
        return;
    }

    // Store user data in localStorage
    localStorage.setItem("firstName", firstName);
    localStorage.setItem("lastName", lastName);
    localStorage.setItem("email", email);
    localStorage.setItem("password", password);
    localStorage.setItem("mobile", mobile);
    localStorage.setItem("address", address);

    document.getElementById("message").textContent = "Signup successful!";

    // Redirect to login page
    window.location.href = "login.html";
});
