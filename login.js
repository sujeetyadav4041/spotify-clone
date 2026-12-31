const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const authTitle = document.getElementById('authTitle');
const authSubmit = document.getElementById('authSubmit');
const passwordInput = document.getElementById('password');
const authMessage = document.getElementById('authMessage');
const authForm = document.getElementById('authForm');

let isSignup = false;

function setMode(signup) {
    isSignup = signup;
    loginTab.setAttribute('aria-pressed', String(!signup));
    signupTab.setAttribute('aria-pressed', String(signup));
    authTitle.textContent = signup ? 'Create your account' : 'Log in';
    authSubmit.textContent = signup ? 'Sign up' : 'Log in';
    passwordInput.autocomplete = signup ? 'new-password' : 'current-password';
    authMessage.textContent = '';
}

loginTab.addEventListener('click', () => setMode(false));
signupTab.addEventListener('click', () => setMode(true));

authForm.addEventListener('submit', event => {
    event.preventDefault();
    authMessage.textContent = isSignup
        ? 'Sign up form ready. Connect a backend to create accounts.'
        : 'Login form ready. Connect a backend to verify accounts.';
});
