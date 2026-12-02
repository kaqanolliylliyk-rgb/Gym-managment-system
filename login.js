const loginForm = document.getElementById("loginform");

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find(user =>
        user.email === email &&
        user.password === password
    );

    if (foundUser) {

        alert("Welcome back, " + foundUser.name + "!");

        window.location.href = "dashboard.html";

    } else {

        alert("Account not found! Please register first.");

    }

});
