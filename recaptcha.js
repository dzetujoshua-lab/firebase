import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";

import {
getAuth,
RecaptchaVerifier,
signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";

const firebaseConfig = {
apiKey: "AIzaSyDb2s85hyOO46vN2AxcxITNoabaayXlzCo",
authDomain: "fir-97c4c.firebaseapp.com",
projectId: "fir-97c4c",
storageBucket: "fir-97c4c.firebasestorage.app",
messagingSenderId: "432554996534",
appId: "1:432554996534:web:b154a0cc5153874df2b997"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const phoneNumberInput = document.getElementById("phoneNumber");
const signInButton = document.getElementById("sign-in-button");
const verificationCodeInput = document.getElementById("verificationCode");
const verifyCodeButton = document.getElementById("verify-code-button");
const phoneLoginForm = document.getElementById("phone-login-form");
const verificationForm = document.getElementById("verification-form");
const messageBox = document.getElementById("message");

let confirmationResult;

window.onload = () => {

window.recaptchaVerifier = new RecaptchaVerifier(
auth,
"recaptcha-container",
{
size: "normal"
}
);

window.recaptchaVerifier.render();

};

signInButton.addEventListener("click",()=>{

const phoneNumber = phoneNumberInput.value;

if(!phoneNumber){
messageBox.textContent="Enter phone number";
return;
}

const appVerifier = window.recaptchaVerifier;

signInWithPhoneNumber(auth, phoneNumber, appVerifier)

.then((result)=>{

confirmationResult=result;

messageBox.textContent="Verification code sent";

phoneLoginForm.style.display="none";
verificationForm.style.display="block";

})

.catch((error)=>{
messageBox.textContent=error.message;
});

});


verifyCodeButton.addEventListener("click",()=>{

const code=verificationCodeInput.value;

if(!code){
messageBox.textContent="Enter verification code";
return;
}

if(!confirmationResult){
messageBox.textContent="Request code first";
return;
}

confirmationResult.confirm(code)

.then((result)=>{

const user=result.user;

messageBox.textContent="Login successful "+user.phoneNumber;

})

.catch(()=>{
messageBox.textContent="Invalid verification code";
});

});