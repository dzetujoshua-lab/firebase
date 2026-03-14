const signUpButton = document.getElementById('signupButton');
const signInButton = document.getElementById('signInButton');

const signInForm = document.getElementById('signin');
const signUpForm = document.getElementById('signUp');

signUpButton.addEventListener('click', function(){
    signInForm.style.display = "none";
    signUpForm.style.display = "block";
});

