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
createUserWithEmailAndPassword,
signInWithEmailAndPassword } from "firebase/auth";
import { log } from "firebase/firestore/pipelines";
const auth = getAuth();
import { onAuthStateChanged } from 'firebase/auth';
import { GoogleAuthProvider, signInWithPopup } from
"firebase/auth";
import { doc } from "firebase/firestore";
import { signOut } from "firebase/auth/cordova";





function compruebaContraseñas(){
    let cont1 = document.querySelector("#txtConCu").value;
    let cont2 = document.querySelector("#txtConfCu").value;
    if(cont1 == cont2){
        return true
    }else{
        return false
    }
}

document.querySelector("#btnCusuario").addEventListener("click",()=>{
    console.log("Entra")
    if(compruebaCampos()){
         if(compruebaContraseñas()){
            let usuario = document.querySelector("#txtMailCu").value;
            let contrasena = document.querySelector("#txtConCu").value;
            console.log(usuario);
            crearCuenta(usuario,contrasena);
        }else{
            mensajeError("las contraseñas no coinciden")
        }
    }
   
    
})

function crearCuenta(usu,con){
        createUserWithEmailAndPassword(auth, usu, con)
        .then(userCred => {
        console.log("Registrado:", userCred.user.email);
        window.location.href = "./index.html"
        correoConfirmacion();
        })
        .catch(err => console.error(err));
}

document.querySelector("#btnGoogle").addEventListener("click",()=>{
    const provider = new GoogleAuthProvider();
            signInWithPopup(auth, provider)
            .then((result) => {
                correoConfirmacion();
            console.log("Google login:", result.user.displayName);
            window.location.href = "/index.html"
        });
})


function correoConfirmacion(){
        user.sendEmailVerification()
        .then(() => {
        console.log("Email de verificación enviado");
        })
        .catch((error) => {
        console.error("Error:", error.message);
        });
}

function compruebaCampos(){
    let comprobador = true;
    let mensaje = "Error \n";
    if(document.querySelector("#txtMailCu").value == ""){
        comprobador = false;
        mensaje += "Correo electronico\n";
    }
    if(document.querySelector("#txtConCu").value == ""){
        comprobador = false;
        mensaje += "Contraseña\n";
    }
     if(document.querySelector("#txtConfCu").value == ""){
        comprobador = false;
        mensaje += "Confimación de contraseña\n";
    }
    if(!document.querySelector("#txtMailCu").value.includes("@") 
        || !document.querySelector("#txtLogMail").value.includes(".")){
        comprobador = false;
        mensaje += "Correo necesita @ y .\n";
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