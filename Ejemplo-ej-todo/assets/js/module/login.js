// Exporta la función `login` para que pueda ser importada y utilizada
// en otros archivos con:  import { login } from './module/login.js'
export function login(username, pass) {

    // Compara si el valor recibido en `username` es exactamente igual a "fernando"
    // y si el valor recibido en `pass` es exactamente igual a "123".
    // El operador === compara valor y tipo (comparación estricta).
    if (username === "fernando" && pass === "123") {

        // Si ambas condiciones se cumplen, la función devuelve true,
        // lo que indica un inicio de sesión exitoso.
        return true;

    } else {

        // Si la comparación falla (ya sea usuario o contraseña incorrectos),
        // la función devuelve false, indicando que el inicio de sesión fue rechazado.
        return false;
    }
}
