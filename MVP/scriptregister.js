document.getElementById('registrationForm').addEventListener('submit', function(event) {
    // Prevent default form submission
    event.preventDefault(); 
    
    // Run validation
    if (validateForm()) {
        alert('Registration successful!');
        // In a real application, you would submit data to the server here.
        // this.submit(); 
    }
});

function validateForm() {
    let isValid = true;

    // Helper functions to get element and display error
    const getElement = (id) => document.getElementById(id);
    const showError = (id, message) => {
        const errorElement = getElement(id + '-error');
        const inputElement = getElement(id);
        errorElement.textContent = message;
        if (message) {
            inputElement.classList.add('input-error');
        } else {
            inputElement.classList.remove('input-error');
        }
    };
    
    // 1. Username Validation (Exactly 8 characters)
    const username = getElement('username').value.trim();
    if (username === '') {
        showError('username', 'Username is required.');
        isValid = false;
    } else if (username.length !== 8) {
        showError('username', 'Username must be exactly 8 characters.');
        isValid = false;
    } else {
        showError('username', '');
    }

    // 2. Password Validation (Exactly 8 characters)
    const password = getElement('password').value;
    if (password === '') {
        showError('password', 'Password is required.');
        isValid = false;
    } else if (password.length !== 8) {
        showError('password', 'Password must be exactly 8 characters.');
        isValid = false;
    } else {
        showError('password', '');
    }

    // 3. Name Validation (Cannot be empty)
    const name = getElement('name').value.trim();
    if (name === '') {
        showError('name', 'Name is required.');
        isValid = false;
    } else {
        showError('name', '');
    }

    // 4. Last Name Validation (Cannot be empty)
    const lastName = getElement('lastName').value.trim();
    if (lastName === '') {
        showError('lastName', 'Last Name is required.');
        isValid = false;
    } else {
        showError('lastName', '');
    }

    // 5. Phone Number Validation (Numbers only and cannot be empty)
    const phone = getElement('phone').value.trim();
    const phoneRegex = /^\d+$/; // Only digits
    if (phone === '') {
        showError('phone', 'Phone Number is required.');
        isValid = false;
    } else if (!phoneRegex.test(phone)) {
        showError('phone', 'Phone Number must only contain digits.');
        isValid = false;
    } else {
        showError('phone', '');
    }

    // 6. Email Validation (Valid format)
    const email = getElement('email').value.trim();
    // Simple regex for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    if (email === '') {
        showError('email', 'Email is required.');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showError('email', 'Invalid email format.');
        isValid = false;
    } else {
        showError('email', '');
    }

    return isValid;
}