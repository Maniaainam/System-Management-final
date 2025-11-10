window.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registrationForm');
    if (!form) {
        console.error("Form not found!");
        return;
    }

    document.getElementById('username').value = userData.username;
    document.getElementById('password').value = userData.password;
    document.getElementById('name').value = userData.name;
    document.getElementById('lastName').value = userData.lastName;
    document.getElementById('phone').value = userData.phone;
    document.getElementById('email').value = userData.email;

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const updatedData = {
            username: document.getElementById('username').value,
            password: document.getElementById('password').value,
            name: document.getElementById('name').value,
            lastName: document.getElementById('lastName').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value
        };
        console.log("Updated User Data:", updatedData);
    });
});
