/* 
  script principal de manejo del formulario y creación de tarjetas
  - Este archivo importa la función `card` desde './scripts/card.js' y la usa
    para crear/añadir una tarjeta cuando el usuario envía el formulario.
  - Comentarios detallados línea por línea a continuación.
*/

/* Importa la función `card` desde el módulo './scripts/card.js'.
   - Suponemos que `card` es una función exportada por ese módulo que,
     dado un URL de imagen y un título, crea y renderiza una tarjeta en el DOM.
   - El import usa syntax ES Modules; el archivo que lo importa debe ejecutarse
     en un entorno que soporte módulos (por ejemplo <script type="module"> en el HTML).
*/
import { card } from '../scripts/card.js';

/* 
  Obtiene una referencia al elemento <form> en el DOM cuyo id es "form".
  - document.getElementById busca y devuelve el elemento con ese id.
  - Guardamos la referencia en la constante `formulario` para reutilizarla.
  - Si no existe un elemento con id "form", `formulario` será null; en producción
    convendría comprobar eso antes de usarlo (defensa contra errores).
*/
const formulario = document.getElementById("form");

/* 
  Añade un "listener" al formulario que escucha el evento "submit".
  - "submit" se dispara cuando el usuario envía el formulario (por ejemplo,
    al pulsar un botón <button type="submit"> o presionar Enter en un campo).
  - El segundo argumento es una función (callback) que recibe el objeto `event`
    que contiene información sobre el evento (por ejemplo, los campos del formulario).
*/
formulario.addEventListener("submit", (event) => {
  /* 
    event.preventDefault()
    - Previene el comportamiento por defecto del evento "submit".
    - Por defecto, enviar un formulario provoca que el navegador recargue la página
      y envíe los datos (GET/POST) al servidor. Aquí no queremos esa recarga:
      manejamos el envío con JavaScript y actualizamos el DOM dinámicamente.
  */
  event.preventDefault();

  /*
    Accede a los valores de los campos del formulario a través de event.target.
    - event.target es el elemento que disparó el evento; en este caso, el <form>.
    - Asumiendo que en el HTML los inputs tienen los atributos `name="img"` y `name="title"`,
      podemos obtener sus valores con `event.target.img.value` y `event.target.title.value`.
    - Esto es equivalente a:
        const form = event.target;
        const img = form.elements['img'].value;
      pero el acceso directo event.target.img es más conciso si existe el atributo name.
    - Nota: sería buena idea validar que los valores no estén vacíos y que la URL sea válida.
  */
  const img = event.target.img.value;
  const title = event.target.title.value;

  /*
    Llama a la función `card` importada pasando los datos del formulario.
    - Se espera que `card(img, title)` cree una tarjeta (por ejemplo, construya
      elementos DOM, los rellene con la imagen y el título, y los inserte en #result).
    - Cualquier lógica de renderizado, animación o almacenamiento debería residir
      en esa función `card` para mantener este archivo limpio y centrado en la interacción.
  */
  card(img, title);

  /*
    Opcional: si deseas limpiar el formulario después de enviar, puedes:
      event.target.reset();
    y si quieres devolver el foco al primer campo:
      event.target.img.focus();
    No lo incluyo de forma obligatoria porque depende del comportamiento deseado.
  */
});
