export class telefono{
    llamada(name){
        console.log("llamando a: ", name)
    }
}

import {telefono} from './module/clases.js'

const llamada= new telefono();
llamada.llamada("fernando")

const otro= new telefono();
otro.llamada("andres")


// ----- Definición de la clase -----
// "class" crea un molde para hacer objetos. Aquí llamamos al molde "Animal".
class Animal {
  // ----- Constructor -----
  // El constructor se ejecuta automáticamente cuando creas un nuevo Animal.
  // Recibe dos datos: "nombre" y "sonido".
  constructor(nombre, sonido) {
    // "this.nombre" es la propiedad del objeto que guardará el nombre.
    this.nombre = nombre;
    // "this.sonido" es la propiedad del objeto que guardará el sonido.
    this.sonido = sonido;
  }

  // ----- Método -----
  // Un método es una función que pertenece al objeto (al molde).
  // Este método no recibe parámetros porque usará los que ya guardamos en "this".
  nombreSonido() {
    // Muestra en la consola el nombre del animal (por ejemplo: "Gato").
    console.log(this.nombre);
    // Muestra en la consola el sonido del animal (por ejemplo: "Meow").
    console.log(this.sonido);
  }
}

// ----- Crear un objeto (instancia) -----
// "new Animal(...)" crea un objeto nuevo usando el molde Animal.
// Le pasamos "Gato" como nombre y "Meow" como sonido.
const gato = new Animal("Gato", "Meow");

// ----- Usar el método -----
// Llamamos al método del objeto "gato" para que imprima por consola.
gato.nombreSonido();


