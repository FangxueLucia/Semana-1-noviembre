const registrarse = document.getElementById("registrarse");
import {inicioSesion} from '../class.js';

const registro = document.getElementById ('registro');
const iniciarSesion = document.getElementById ('iniciarSesion');
login.addEventListener("click", ()=>{
	iniciarSesion.style.visibility="visible";
	registro.style.visibility="hidden";
})

registrarse.addEventListener("click", ()=>{
	registro.style.visibility="visible";
	iniciarSesion.style.visibility="hidden";
})

const signup = new inicioSesion("valentin", "1234");


const formulario = document.getElementById("formulario");
let enviar = document.getElementById("enviar");
formulario.addEventListener("submit", (e)=>{
	e.preventDefault();
	const usuario = e.target.usuario.value;
	const contraseña = e.target.Contraseña.value;
	signup.login(usuario, contraseña);
})

const formulario2 = document.getElementById("formulario2");
let submit = document.getElementById("submit");
formulario2.addEventListener("submit", (e)=>{
	e.preventDefault();
	const usuario = e.target.usuario.value;
	const contraseña = e.target.contraseña.value;
	const email = e.target.email.value;
	const edad = e.target.edad.value;
	console.log(usuario, contraseña, email, edad);
	signup.registros(usuario, contraseña, email, edad);
})