function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const error = document.getElementById("error");
    const message = document.getElementById("message");

    // Dummy credentials
    const demoEmail = "setlhomoraymond@gmail.com";
    const demoPassword = "Stizzy_Wizzy32";

     error.textContent = "";
    message.textContent = "";

    if (email === demoEmail && password === demoPassword) {
        document.querySelector(".login-box").style.display = "none";
        document.getElementById("inbox").style.display = "block";
    } else {
        error.textContent = "Wrong email or password";
    }
}