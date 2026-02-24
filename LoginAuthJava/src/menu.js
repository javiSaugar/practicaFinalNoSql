import { initializeApp } from "firebase/app";
import { getFirestore, collection,addDoc, where,documentId,onSnapshot,updateDoc, query, doc,getDocs, setDoc } from "firebase/firestore"; 
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
// Agrega documentId a la lista de imports

const firebaseConfig = {
  apiKey: "AIzaSyA5nBt8uHbFh57oCZuxrRXbrTPAJxcCD0c",
  authDomain: "proyecto1damjs.firebaseapp.com",
  projectId: "proyecto1damjs",
  storageBucket: "proyecto1damjs.firebasestorage.app",
  messagingSenderId: "896183920140",
  appId: "1:896183920140:web:cae671088f35c5d292f029"
};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app, "bd-nosql");
let tieneCv = false;
let modalCV = new bootstrap.Modal(
                document.getElementById("modalCV")
            );

existeLogin();

document.querySelector("#cSesion").addEventListener("click", () => {
    logout();
});

function existeLogin() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            leerCandidatos(user);
            leerOfertas();
            comprobarTieneCv(user)
           
            document.querySelector("#user").innerText = user.email
            document.querySelector("#btnCOferta").addEventListener("click",()=>{
             crearOferta(user);
             
            })
           
            let btnPub = document.querySelector("#btnPublicar");
            document.querySelector("#btnMiCv").addEventListener("click",()=>{
                let txtMail = document.querySelector("#txtEmail");
                
                if(tieneCv){
                    console.log(user.uid+" tiene CV");
                    txtMail.value = user.email
                    btnPub.innerText = "Modificar"
                    btnPub.value = "Modificar"
                    seteoDatosModificar(user)
                    modalCV.show();
                }else{
                    txtMail.value = user.email
                    modalCV.show();
                    console.log(user.uid+" no tiene")
                }
            })
             btnPub.addEventListener("click",()=>{
                    if(btnPub.value == "Modificar"){
                        modificarCandidato(user);
                    }else{
                        crearCandidato(user);
                    }
                })

        } else {
            console.log('Usuario no autenticado');
            window.location.replace('/login.html');
        }
    });
}

async function logout() {
    try {
        await signOut(auth);
        console.log('Sesión cerrada');
        localStorage.clear();
        sessionStorage.clear();
        window.location.replace('/login.html');
    } catch (error) {
        console.error('Error al cerrar sesión:', error);
    }
}

function leerCandidatos(user) {
    const colRef = collection(db, "candidatos");
    onSnapshot(colRef, (snapshot) => {
        document.querySelector("#usuarios").innerHTML= "";
        snapshot.forEach((doc) => {
            let datos = doc.data();
            let es = doc.id;
            if(user.uid !== es){
            let columnDiv = document.createElement("div");
            columnDiv.className = "col-lg-3 col-md-4 col-sm-6 p-3"; 
            let cardDiv = document.createElement("div");
            cardDiv.className = "card text-center p-4 border border-white rounded-4 shadow-sm h-100";
            cardDiv.style.backgroundColor = "#212529"; 

            let h1 = document.createElement("h2");
            let p = document.createElement("p");
            let pCiudad = document.createElement("p");
            let btn = document.createElement("a");
            let img = document.createElement("img");

            img.src = "./src/imagenes/icono_usuario.png";
            img.className = "mx-auto mb-3 rounded-circle bg-light p-2 border border-white";
            img.style.width = "70px";
            h1.innerHTML = '<i class="bi bi-person-square"></i> ' +datos.nombre  
            h1.className = "h5 fw-bold mb-1 text-white";
            p.innerHTML = '<i class="bi bi-person-workspace m-2"></i> '+datos.puesto;
            p.className = "card-text text-light opacity-75 small mb-4";
            pCiudad.innerHTML = '<i class="bi bi-house-door-fill m-2"></i> '+datos.ciudad;
            pCiudad.className = "card-text text-light opacity-75 small mb-4"

            btn.id = "verCv";
            btn.textContent = "Ver más";
            btn.className = "btn color_beige btn-sm px-4 rounded-pill fw-bold mt-auto"; 
            btn.setAttribute("data-bs-target", "#modalVerMas");
            btn.setAttribute("data-bs-toggle", "modal");
            btn.addEventListener("click",()=>{
                verMas(doc.id);
            })
            cardDiv.append(img,  h1, p,pCiudad, btn);
            columnDiv.append(cardDiv);
            document.querySelector("#usuarios").append(columnDiv);
            }else{
                tieneCv = true;
                
            }
        });
    }, (error) => {
        
        console.error(" ERROR:", error.code, error.message);
    });
}

function leerOfertas(){
    timer()
    const contenedorOfertas = document.querySelector("#ofertas");
    const colRef = collection(db, "ofertas");
    onSnapshot(colRef, (snapshot) => {
        contenedorOfertas.innerHTML = ""; 
        snapshot.forEach((doc) => {
            let datos = doc.data();
            let div = document.createElement("div");
            div.classList.add("col-12", "col-md-6", "col-lg-3","p-2");
            let card = document.createElement("div");
            card.classList.add("card", "color_beige", "h-100");
            let img = document.createElement("img");
            img.src = "./src/imagenes/icono-oferta.png";
            img.classList.add("card-img-top");
            let body = document.createElement("div");
            body.classList.add("card-body", "text-center");
            let h5 = document.createElement("h5");
            h5.classList.add("card-title");
            h5.innerText = datos.titulo;
            let p = document.createElement("p");
            p.classList.add("card-text");
            p.innerText = datos.descripcion;
            let btn = document.createElement("a");
            btn.classList.add("btn", "btn-dark", "mt-3");
            btn.textContent = "Ver oferta";
            btn.setAttribute("data-bs-target", "#modalVerOferta");
            btn.setAttribute("data-bs-toggle", "modal");
            body.append(h5, p, btn);
            card.append(img, body);
            div.append(card);
            contenedorOfertas.append(div);
            btn.addEventListener("click",()=>{
                document.querySelector("#tituloOF").innerText = datos.titulo;
                document.querySelector("#empresaOF").innerHTML = '<i class="bi bi-building-fill"></i> '+datos.empresa;
                document.querySelector("#ciudadOF").innerHTML = '<i class="bi bi-geo-alt-fill"></i> '+datos.ciudad;
                document.querySelector("#descripcionOF").innerHTML = '<i class="bi bi-pencil-fill"></i> '+datos.descripcion;
            })
        });
    }, (error) => {
        console.error(" ERROR:", error.code, error.message);
    });
}

document.querySelector("#btnHabilidad").addEventListener("click",()=>{
    if(document.querySelector("#txtHabilidad").value.trim() !="" ){
        let divChab = document.createElement("div");
        let divHabilidad = document.createElement("div");
        let h5Habilidad = document.createElement("h5");
        let aCerrar = document.createElement("a");
        divChab.classList.add("p-2")
        aCerrar.classList.add("btn", "btn-danger");
        aCerrar.innerHTML = '<i class="bi bi-x-square-fill"></i>'
        divHabilidad.classList.add("d-flex","justify-content-between","p-2","bg-dark","texto_beige","rounded","border","border-black");
        h5Habilidad.innerText = document.querySelector("#txtHabilidad").value.trim();
        divHabilidad.append(h5Habilidad,aCerrar);
        divChab.append(divHabilidad);
        document.querySelector("#hablidades").append(divChab);
        document.querySelector("#txtHabilidad").value = "";
        aCerrar.addEventListener("click",()=>{
            divChab.remove();
        })
    }else{
        alert("Tiene que haber una Habilidad para añadirla");
    }
})

function compruebavaciosCandidatos(){
    let comprobador = true;
    let mensaje = "Error Campo: \n";
    let regex = "/^[^\s@]+@[^\s@]+\.[^\s@]+$/";
    if(document.querySelector("#txtNombre").value.trim() =="" ){
        comprobador = false;
        mensaje += "Nombre \n"
    }
    if(document.querySelector("#txtApellidos").value.trim() =="" ){
        comprobador = false;
        mensaje += "Apellidos \n"
    }
    if(document.querySelector("#txtEmail").value.trim() =="" && !document.querySelector("#txtEmail").value.trim().includes("@")
    && !document.querySelector("#txtEmail").value.trim().includes(".com")){
        comprobador = false;
        mensaje += "Email asegurese de que contenga @ y .com \n"
    }
    if(document.querySelector("#txtPuesto").value.trim() ==""){
        comprobador = false;
        mensaje += "Puesto\n"
    }
    
     if(document.querySelector("#txtCiudadCan").value.trim() ==""){
        comprobador = false;
        mensaje += "Ciudad\n"
    }
    if(document.querySelector("#txtDescripcionCan").value.trim() ==""){
        comprobador = false;
        mensaje += "Descripcion\n"
    }

    if(!comprobador){
        alert(mensaje);
    }
    return comprobador;
}

async function crearCandidato(user){
   if(compruebavaciosCandidatos()){
      let listh5 = document.querySelectorAll("#hablidades h5");
      let arrayHabilidades = [];
    console.log(listh5)
    listh5.forEach(hab => {
        console.log(hab.innerText)
        arrayHabilidades.push(hab.innerText)
   });
   console.log(arrayHabilidades)
    await setDoc(doc(db, "candidatos", user.uid), {
        nombre: document.querySelector("#txtNombre").value,
        apellidos: document.querySelector("#txtApellidos").value,
        email:document.querySelector("#txtEmail").value,
        puesto:document.querySelector("#txtPuesto").value,
        ciudad:document.querySelector("#txtCiudadCan").value,
        descripcion: document.querySelector("#txtDescripcionCan").value,
        habilidades:arrayHabilidades
    });
    modalCV.hide()
    mensajeExito("CV creado con exito")
   }else{
        mensajeError("Error al Crear su CV: ", error)
   }
    
}

async function modificarCandidato(user){
    try {
        if(compruebavaciosCandidatos()){
            let listh5 = document.querySelectorAll("#hablidades h5");
            let arrayHabilidades = [];
            console.log(listh5)
            listh5.forEach(hab => {
            console.log(hab.innerText)
            arrayHabilidades.push(hab.innerText)
             });
        console.log(arrayHabilidades)
        await updateDoc(doc(db, "candidatos", user.uid), {        
            nombre: document.querySelector("#txtNombre").value,
            apellidos: document.querySelector("#txtApellidos").value,
            email:document.querySelector("#txtEmail").value,
            puesto:document.querySelector("#txtPuesto").value,
            ciudad:document.querySelector("#txtCiudadCan").value,
            descripcion: document.querySelector("#txtDescripcionCan").value,
            habilidades: arrayHabilidades
            });
            mensajeExito("CV Modificado con exito")
                modalCV.hide()

        }
    } catch (error) {
        mensajeError("Error al modificar su CV: "+ error)
    }
}

async function crearOferta(user) {
    try {
        await addDoc(collection(db, "ofertas"), {
            titulo: document.querySelector("#txtTitulo").value,
            empresa: document.querySelector("#txtEmpresa").value,
            descripcion: document.querySelector("#txtDescripcion").value,
            ciudad: document.querySelector("#txtCiudad").value,
            creadoPor: user.uid 
        });
        mensajeExito("Oferta creada con exito")
    } catch (error) {
        mensajeError("Error al crear la oferta: ", error);
    }
}

function timer(){
    let timerInterval;
    Swal.fire({
    title: "Cargando archivos",
    theme:"dark",
    html: "Se cerrara en  <b></b>",
    timer: 2000,
    timerProgressBar: true,
    didOpen: () => {
        Swal.showLoading();
        const timer = Swal.getPopup().querySelector("b");
        timerInterval = setInterval(() => {
        timer.textContent = `${Swal.getTimerLeft()}`;
        }, 100);
    },
    willClose: () => {
        clearInterval(timerInterval);
    }
    }).then((result) => {
    if (result.dismiss === Swal.DismissReason.timer) {
    }
    });
}

function mensajeExito(mensaje){
    Swal.fire({
        position: "mid",
        icon: "success",
        theme:"dark",
        title: mensaje,
        showConfirmButton: false,
        timer: 1000
    });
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


function mensajeCrearCv(user){
    Swal.fire({
        title: "No tienes CV ",
        text: "Desea Crear su CV",
        icon: "info",
        showCancelButton: true,
        confirmButtonColor: "#CBBFAE",
        cancelButtonColor: "#d33",
        confirmButtonText: "Crear",
        cancelButtonText: "Cerrar",
        theme: 'dark'
        }).then((result) => {
        if (result.isConfirmed) {
            document.querySelector("#txtEmail").value = user.email
            modalCV.show();
        }
    });
}

function comprobarTieneCv(user){
const q = query(
        collection(db, "candidatos"),
        where(documentId(), "==", user.uid)
    );
    onSnapshot(q, (snapshot) => {
        if (snapshot.empty) {
            mensajeCrearCv(user);
        } else {
            console.log(user.uid+" tiene CV");
            tieneCv = true;
        }
    });
}

async function seteoDatosModificar(user) {
    const q = query(
        collection(db, "candidatos"),
        where("email", "==", user.email)
    );

    const snapshot = await getDocs(q);

    if (snapshot.empty) {
        console.log("No hay CV");
        return;
    }
    snapshot.forEach(doc => {
        const data = doc.data();
        document.getElementById("txtNombre").value = data.nombre || "";
        document.getElementById("txtApellidos").value = data.apellidos || "";
        document.getElementById("txtEmail").value = data.email || "";
        document.getElementById("txtCiudadCan").value = data.ciudad || "";    
        document.getElementById("txtPuesto").value = data.puesto || "";
        document.getElementById("txtDescripcionCan").value = data.descripcion || "";
        const contenedor = document.getElementById("hablidades");
        contenedor.innerHTML = "";

        if (Array.isArray(data.habilidades)) {
        data.habilidades.forEach(hab => {
            let divChab = document.createElement("div");
            let divHabilidad = document.createElement("div");
            let h5Habilidad = document.createElement("h5");
            let aCerrar = document.createElement("a");
            divChab.classList.add("p-2")
            aCerrar.classList.add("btn", "btn-danger");
            aCerrar.innerHTML = '<i class="bi bi-x-square-fill"></i>'
            divHabilidad.classList.add("d-flex","justify-content-between","p-2","bg-dark","texto_beige","rounded","border","border-black");
            h5Habilidad.innerText = hab;
            divHabilidad.append(h5Habilidad,aCerrar);
            divChab.append(divHabilidad);
            document.querySelector("#hablidades").append(divChab);
            document.querySelector("#txtHabilidad").value = "";
            aCerrar.addEventListener("click",()=>{
                divChab.remove();
            })
        });
        }
    });
}

function buscarCandidato(id, vuelve) {
    const q = query(
        collection(db, "candidatos"),
        where(documentId(), "==", id)
    );

    onSnapshot(q, (snapshot) => {
        if (!snapshot.empty) {
            snapshot.forEach((doc) => {
                vuelve(doc.data());
            });
        }
    });
}

function verMas(id) {
    buscarCandidato(id, (datos) => {

        document.querySelector("#nombreMI").innerHTML =
            '<i class="bi bi-person-vcard-fill"></i> ' +
            datos.nombre + " " + datos.apellidos;

        document.querySelector("#emailMI").innerHTML =
            '<i class="bi bi-envelope-fill m-2"></i>' + datos.email;

        document.querySelector("#puestoMI").innerHTML =
            '<i class="bi bi-person-workspace m-2"></i> ' + datos.puesto;

        document.querySelector("#ciudadMI").innerHTML =
            '<i class="bi bi-house-door-fill m-2"></i> ' + datos.ciudad;

        document.querySelector("#descripcionMI").innerHTML =
            '<i class="bi bi-pencil-fill m-2"></i> ' + datos.descripcion;

        const lista = document.querySelector("#hablidadesMI");
        lista.innerHTML = "";

        datos.habilidades.forEach(habilidad => {
            let li = document.createElement("li");
            li.classList.add("list-group-item", "p-3");
            li.innerHTML =
                '<i class="bi bi-award-fill"></i> ' + habilidad;
            lista.append(li);
        });
    });
}
