// Importa la función/valor por defecto exportado desde './scripts/tarjeta.js'.
// Se asume que `tarjeta.js` exporta por defecto una función llamada `card`
// o un objeto con métodos; aquí la importación la nombramos `card`.
import card from './scripts/tarjeta.js'


// ---------- Datos: array de objetos (cada objeto representa un producto) ----------
const producto = [
  {
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb2FTeF9vs0h5W5-8AaOT8GELe9oASI3BiNn9RB60NJcGLU17DYjxsT64hELKzs_e8uChKsnlnPd5kQZxtDHMDLOYZ7x7GPT5y3WCEfCe_&s=10',
    title: 'titulo 1'
  },
  {
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb2FTeF9vs0h5W5-8AaOT8GELe9oASI3BiNn9RB60NJcGLU17DYjxsT64hELKzs_e8uChKsnlnPd5kQZxtDHMDLOYZ7x7GPT5y3WCEfCe_&s=10',
    title: 'titulo 2'
  },
  {
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb2FTeF9vs0h5W5-8AaOT8GELe9oASI3BiNn9RB60NJcGLU17DYjxsT64hELKzs_e8uChKsnlnPd5kQZxtDHMDLOYZ7x7GPT5y3WCEfCe_&s=10',
    title: 'titulo 3'
  },
  {
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb2FTeF9vs0h5W5-8AaOT8GELe9oASI3BiNn9RB60NJcGLU17DYjxsT64hELKzs_e8uChKsnlnPd5kQZxtDHMDLOYZ7x7GPT5y3WCEfCe_&s=10',
    title: 'titulo 4'
  },
  {
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRb2FTeF9vs0h5W5-8AaOT8GELe9oASI3BiNn9RB60NJcGLU17DYjxsT64hELKzs_e8uChKsnlnPd5kQZxtDHMDLOYZ7x7GPT5y3WCEfCe_&s=10',
    title: 'titulo 5'
  }
]


// ---------- Datos alternativos: objeto con arrays (otra estructura) ----------
// `product` es un objeto donde cada propiedad (img, title) es un arreglo paralelo.
// Es decir, product.img[i] corresponde con product.title[i].
// Esta estructura puede usarse, pero en la práctica suele ser menos intuitiva
// que un array de objetos (como `producto`) porque separa los atributos.
const product = {
  img: ['wefwefwef','aaaaa', 'wefwefwef'],
  title: ['tttttttt', 'ttttttt', 'tttttt']
}


// ---------- Ejemplo de uso de forEach sobre product.img ----------
// Recorre cada elemento del array product.img.
// Parámetros del callback: (item, i, array)
// - item: valor actual (la URL en este caso)
// - i: índice actual
// - array: el array original (product.img)
product.img.forEach((item, i, array) => {
  console.log(item)         // imprime el elemento actual
  console.log(array[1])     // imprime siempre el elemento en la posición 1 del array original
  // Nota: array[1] dentro del bucle siempre mostrará el mismo valor (el segundo),
  // probablemente esa línea la tienes solo para pruebas / debug.
})


// ---------- Llamada final a la función `card` pasando el array `producto` ----------
// Asumimos que `card` está diseñada para recibir un array de objetos y renderizar
// varias tarjetas en el DOM. Si `card` espera un solo objeto, habría que iterar.
card(producto)
