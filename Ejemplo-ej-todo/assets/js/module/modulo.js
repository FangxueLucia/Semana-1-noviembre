// Importa la función `login` desde el módulo relativo './module/login.js'.
// Se asume que `login` existe y es accesible; el comportamiento exacto
// (si es síncrono o devuelve una promesa) depende del archivo importado.
import { login } from './login.js';



// Selecciona el elemento del DOM con id "formulario" y lo guarda en la constante `formulario`.
// `document.getElementById` devuelve el elemento o `null` si no existe.
const formulario = document.getElementById("formulario");
// Selecciona el elemento del DOM con id "toast" (usado para mostrar mensajes al usuario).
const toast = document.getElementById("toast")
// const username=document.getElementsByName("username")[0]  // línea comentada: alternativa para obtener el input por nombre

// Añade un 'listener' (manejador) al evento "submit" del formulario.
// Cuando el formulario se envía, se ejecuta la función flecha.
formulario.addEventListener("submit", (e) => {
    // Evita el comportamiento por defecto del formulario (que recargaría la página).
    e.preventDefault();
    // Lee el valor del campo `username` a partir del target del evento (el formulario).
    // `e.target` es el formulario y `e.target.username` accede al input con name="username".
    const username = e.target.username.value
    // Lee el valor del campo `password` de la misma manera.
    const password = e.target.password.value

    // Llama a la función `login` con username y password.
    // Se guarda el resultado en `loginVar`. Aquí se asume que `login` devuelve
    // un valor "truthy" en caso de éxito y "falsy" en caso de fallo.
    const loginVar = login(username, password);
    if (loginVar) {

        // Si la autenticación es "exitosa" (loginVar truthy), mostramos el toast en verde.
        toast.style.display = "flex"
        toast.style.backgroundColor = "green"
        toast.innerText = "Success"
    } else {
        // Si la autenticación falla (loginVar falsy), mostramos el toast en rojo.
        toast.style.display = "flex"
        toast.style.backgroundColor = "red"
        toast.textContent = "Denied"

    }
    // Reinicia los campos del formulario (vacía username y password).
    formulario.reset()
})
