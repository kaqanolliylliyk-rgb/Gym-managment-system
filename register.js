const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const trainer = document.getElementById("trainer").value;
    const selectedPlan = document.getElementById("plan").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("This email is already registered!");
        return;
    }

    const newUser = {
        name: name,
        email: email,
        password: password,
        trainer: trainer,
        plan: selectedPlan
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("selectedPlan", selectedPlan);

    alert("Registration successful! Continue to payment.");

    window.location.href = "payment.html";
});