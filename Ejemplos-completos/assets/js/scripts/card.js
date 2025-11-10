// Obtiene una referencia al contenedor donde se mostrarán las tarjetas.
// Este elemento debe existir en el HTML con id="result".
const result = document.getElementById("result");

/*
  Exporta la función `card` para poder usarla en otros archivos.
  Esta función toma dos parámetros:
  - img: URL de la imagen que se mostrará en la tarjeta.
  - title: texto o título que se mostrará en la tarjeta.
*/
export function card(img, title) {

    /*
      Inserta (agrega) contenido HTML dentro del contenedor #result.
      Usamos innerHTML += para añadir nuevas tarjetas sin reemplazar las anteriores.
      El contenido insertado es una tarjeta con estructura HTML y clases CSS ya definidas.
      Notar que se usa template string (``) para poder insertar variables con ${}.
    */
    result.innerHTML += `
<!-- Tarjeta tomada de Uiverse.io y adaptada -->
<div class="card">

  <!-- Contenedor decorativo que incluye nubes y sol animados -->
  <div class="container">

    <!-- Nube frontal (animación incluida en el CSS) -->
    <div class="cloud front">
      <span class="left-front"></span>
      <span class="right-front"></span>
    </div>

    <!-- Dos círculos que dan el efecto del sol y su resplandor -->
    <span class="sun sunshine"></span>
    <span class="sun"></span>

    <!-- Nube trasera -->
    <div class="cloud back">
      <span class="left-back"></span>
      <span class="right-back"></span>
    </div>

  </div>

  <!-- Contenedor del título de la tarjeta -->
  <div class="card-header">
    <span>${title}</span> <!-- Se inserta el texto recibido en la función -->
  </div>

  <!-- Contenedor donde se muestra la imagen -->
  <!-- IMPORTANTE: <span> se usa como wrapper, pero la imagen se maneja con <img> -->
  <span class="temp">
    <img src="${img}"> <!-- Se inserta la URL recibida en la función -->
  </span>

  <!-- Texto decorativo (valor fijo en este caso) -->
  <div class="temp-scale">
    <span>Celcius</span>
  </div>

</div>
`;
}
