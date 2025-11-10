// Definimos una "clase" llamada Animal.
// Una clase es como un molde o receta para crear objetos (animales).
class Animal {
  // Definimos un método llamado nombreSonido.
  // Un método es una función que pertenece al objeto.
  // Este método recibe 2 datos: "nombre" y "sonido".
  nombreSonido(nombre, sonido) {
    // console.log imprime texto en la consola del navegador o de Node.
    // Aquí imprimimos primero el nombre y luego el sonido separados por un espacio.
    console.log(nombre, sonido);
  }
}

// Aquí creamos un nuevo objeto usando el molde Animal.
// "new Animal()" crea una instancia (un animal concreto).
// En este caso la instancia se guarda en la variable llamada "gato".
const gato = new Animal();

// Aquí llamamos al método "nombreSonido" del objeto "gato".
// Le pasamos dos argumentos: "Gato" y "Meow".
// Eso hace que dentro del método, la variable "nombre" valga "Gato"
// y la variable "sonido" valga "Meow".
gato.nombreSonido("Gato", "Meow");
// Resultado visible en la consola:
// Gato Meow

const perro = new Animal();
perro.nombreSonido("Perro", "Guau");
const oveja = new Animal();
oveja.nombreSonido("Oveja", "Beeeeeee");