import { initializeApp } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-auth.js";
import { getFirestore, getDoc, doc } from "https://www.gstatic.com/firebasejs/12.10.0/firebase-firestore.js";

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
const db = getFirestore(app);

onAuthStateChanged(auth, (user)=>{

    const loggedInUserId = localStorage.getItem('loggedInUserId');

    if(loggedInUserId){

        const docRef = doc(db, "users", loggedInUserId);

        getDoc(docRef)
        .then((docSnap)=>{

            if(docSnap.exists()){

                const userData = docSnap.data();

                document.getElementById('loggedUserFName').innerText = userData.firstName;
                document.getElementById('loggedUserLName').innerText = userData.lastName;
                document.getElementById('loggedUserEmail').innerText = userData.email;

            }
            else{
                console.log("no document found matching id")
            }

        })
        .catch((error)=>{
            console.log("Error getting document", error);
        })

    }
    else{
        console.log("User Id not Found in Local Storage")
    }

})

const logoutBtn = document.getElementById("logout");

logoutBtn.addEventListener("click", () => {

    signOut(auth)
    .then(() => {
        window.location.href = "index.html";
    })
    .catch((error) => {
        console.log("Error signing out:", error);
    });

});