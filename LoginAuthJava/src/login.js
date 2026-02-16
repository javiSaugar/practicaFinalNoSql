// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA5nBt8uHbFh57oCZuxrRXbrTPAJxcCD0c",
  authDomain: "proyecto1damjs.firebaseapp.com",
  projectId: "proyecto1damjs",
  storageBucket: "proyecto1damjs.firebasestorage.app",
  messagingSenderId: "896183920140",
  appId: "1:896183920140:web:cae671088f35c5d292f029"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

import { getAuth,
sendPasswordResetEmail,
signInWithEmailAndPassword } from "firebase/auth";
import { log } from "firebase/firestore/pipelines";
const auth = getAuth();
import { onAuthStateChanged } from 'firebase/auth';
import { GoogleAuthProvider, signInWithPopup } from
"firebase/auth";

import { doc } from "firebase/firestore";
import { signOut } from "firebase/auth/cordova";
 
document.querySelector("#btnLogin").addEventListener("click",()=>{
    let usuario = document.querySelector("#txtLogMail").value;
    let contrasena = document.querySelector("#txtLogCon").value;
   if(compruebaCampos()){
        login(usuario,contrasena);
   }
    
})

function login(usu,con){
    signInWithEmailAndPassword(auth, usu, con)
    .then(userCred => {
    console.log("Logueado:", userCred.user.email);
    window.location.href = "/index.html"
    });
}

document.querySelector("#btnGoogle").addEventListener("click",()=>{
    const provider = new GoogleAuthProvider();
            signInWithPopup(auth, provider)
            .then((result) => {
            console.log("Google login:", result.user.displayName);
            window.location.href = "/index.html"
        });
})

document.querySelector("#btnEnvRcon").addEventListener("click",()=>{
    envioCorreoRecuperacion(document.querySelector("#emailRecuperacion").value);
})

function envioCorreoRecuperacion(email){
    sendPasswordResetEmail(auth, email)
        .then(() => {
            alert("Correo de recuperación enviado a "+email);
        })
        .catch((error) => {
            console.error("Error:", error.message);
        });
}

function compruebaCampos(){
    let comprobador = true;
    let mensaje = "Error \n";
    if(document.querySelector("#txtLogMail").value == ""){
        comprobador = false;
        mensaje += "Correo electronico\n";
    }
    if(document.querySelector("#txtLogCon").value == ""){
        comprobador = false;
        mensaje += "Contraseña\n";
    }
    if(!document.querySelector("#txtLogMail").value.includes("@") 
        || !document.querySelector("#txtLogMail").value.includes(".")){
        comprobador = false;
        mensaje += "Correo necesita @ y .\n";
    }
    if(!comprobador){
        mensajeError(mensaje);
    }
    return comprobador;
}

function mensajeError(mensaje){
    Swal.fire({
        position: "mid",
        icon: "error",
        theme:"dark",
        title: mensaje,
        showConfirmButton: false,
        timer: 1000
    });
}