// Exporta la función tarjeta como exportación por defecto del módulo.
// Esto permite importarla usando:  import tarjeta from './scripts/tarjeta.js'
export default function tarjeta(prod) {

    // Obtiene el contenedor donde se insertarán las tarjetas.
    // Se asume que existe un elemento en el HTML con id="result".
    const result = document.getElementById("result");

    /* 
      Recorre el arreglo 'prod' usando forEach.
      - 'value' es el objeto actual (ej: { img: "...", title: "..." })
      - 'key' sería el índice, pero no lo usas en este caso.
    */
    prod.forEach((value, key) => {

        // Solo para depuración, imprime el título en consola cada vez que se crea una tarjeta
        console.log("este es el valor: ", value.title);

        /* 
          Agrega HTML al contenedor:
          - Se usa result.innerHTML += ... para concatenar nueva tarjeta.
          - Este método es simple pero puede ser más lento si se generan muchas tarjetas 
            porque obliga al navegador a re-procesar el HTML cada vez.
          - Alternativa más eficiente: crear elementos usando createElement y appendChild.
        */
        result.innerHTML += `
<!-- Tarjeta de estilo tomada de Uiverse.io -->
<div class="card">
  
  <!-- Contenedor decorativo (sol y nubes animadas) -->
  <div class="container">
    <div class="cloud front">
      <span class="left-front"></span>
      <span class="right-front"></span>
    </div>

    <!-- Sol (uno fijo y uno animado para efecto de brillo) -->
    <span class="sun sunshine"></span>
    <span class="sun"></span>

    <!-- Segunda nube al fondo -->
    <div class="cloud back">
      <span class="left-back"></span>
      <span class="right-back"></span>
    </div>
  </div>

  <!-- Encabezado de la tarjeta (aquí va el título) -->
  <div class="card-header">
    <span>${value.title}</span>
  </div>

  <!-- Contenedor donde se muestra la imagen -->
  <!-- Se coloca dentro de span.temp para aprovechar el estilo existente -->
  <span class="temp">
    <img src="${value.img}" alt="imagen del producto">
  </span>

  <!-- Pie de la tarjeta (texto fija: "Celcius" en este caso) -->
  <div class="temp-scale">
    <span>Celcius</span>
  </div>

</div>`;
    });
}
