var form = document.getElementById('auth-form');
var titleElement = document.getElementById('form-title');
var submitButton = document.getElementById('submit-button');
var toggleButton = document.getElementById('toggle-auth-mode');
var messageBox = document.getElementById('message-box');

var isSignUpMode = true;

function showMessage(message, isSuccess) {
    messageBox.textContent = message;
    messageBox.className = 'message-box';
    messageBox.classList.add(isSuccess ? 'success' : 'error');
    messageBox.classList.remove('hidden');


    setTimeout(() => {
        messageBox.classList.add('hidden');
    }, 5000);
}

async function handleSubmit(event) {
    event.preventDefault();

    var email = form.email.value;
    var password = form.password.value;

    if (!email || !password) {

        alert("Please fill in both fields.");
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = isSignUpMode ? 'Signing Up...' : 'Logging In...';

    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
        if (email === "test@gmail.com" && password === "password123") {
            if (isSignUpMode) {
                throw new Error("This email is already registered. Please log in.");
            } else {
                showMessage(`Success! Welcome back, ${email}. (Mock Log In)`, true);
            }
        } else if (email.startsWith("error@")) {
            throw new Error("Authentication failed due to server error.");
        } else {
            if (isSignUpMode) {
                showMessage(`Success! Account created for ${email}. (Mock Sign Up)`, true);
            } else {
                throw new Error("Invalid credentials. Please check your email and password.");
            }
        }

        form.reset();

    } catch (error) {
        var errorMessage = error.message || (isSignUpMode
            ? "Sign Up failed. Try a different email."
            : "Log In failed. Check credentials.");



        alert(errorMessage);

        console.error("Mock Auth Error:", error);

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = isSignUpMode ? 'Sign Up' : 'Log In';
    }
}

function toggleMode(event) {
    event.preventDefault();

    isSignUpMode = !isSignUpMode;

    titleElement.textContent = isSignUpMode ? 'Sign Up' : 'Log In';
    submitButton.textContent = isSignUpMode ? 'Sign Up' : 'Log In';
    toggleButton.textContent = isSignUpMode ? 'Log In' : 'Sign Up';

    var toggleText = document.querySelector('.toggle-text');
    toggleText.innerHTML = isSignUpMode
        ? 'Already have an account? <button id="toggle-auth-mode" class="toggle-button">Log In</button>'
        : 'Don\'t have an account? <button id="toggle-auth-mode" class="toggle-button">Sign Up</button>';

    document.getElementById('toggle-auth-mode').addEventListener('click', toggleMode);

    messageBox.classList.add('hidden');
    form.reset();
}

form.addEventListener('submit', handleSubmit);