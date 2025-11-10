class cajero {
	constructor(saldo, cantidad) {
		this.saldo = saldo || 300;
		this.cantidad = cantidad || 100;
	}
	saldoCantidad(){
		if (this.cantidad > this.saldo) {
			console.log("no puedo sacar todo eso");
			
		} else { 
			console.log("hay suficiente dinero, en tu cuenta quedan: ", this.saldo - this.cantidad);
		}
	}
}

const miCajero = new cajero (300, 100);
miCajero.saldoCantidad();


// 🔹 Creamos una clase llamada "cajero".
// Una clase es como una plantilla o "receta" que sirve para crear objetos.
// En este caso, cada "cajero" será un objeto que puede tener un saldo y una cantidad de dinero a sacar.
class cajero {

  // 🔹 El "constructor" se ejecuta automáticamente cada vez que creamos un nuevo cajero.
  // Aquí es donde le decimos cuál es su saldo (cuánto dinero tiene)
  // y cuánto dinero queremos sacar (cantidad).
  constructor(saldo, cantidad) {

    // Guardamos el valor que recibimos en una variable interna llamada "this.saldo".
    // El "this" se refiere al objeto actual (el cajero que estamos creando).
    // Si no se le pasa ningún saldo, por defecto se usa 300.
    this.saldo = saldo || 300;

    // Guardamos la cantidad que queremos sacar en otra variable interna llamada "this.cantidad".
    // Si no se le pasa ninguna cantidad, por defecto se usa 100.
    this.cantidad = cantidad || 100;
  }

  // 🔹 Este método (función) se llama "saldoCantidad".
  // Es una acción que puede hacer el cajero: comprobar si hay dinero suficiente para sacar.
  saldoCantidad() {

    // Aquí comparamos la cantidad que se quiere sacar con el dinero que hay disponible.
    // Usamos "this.cantidad" y "this.saldo" para acceder a los datos guardados dentro del objeto.
    if (this.cantidad > this.saldo) {
      // Si la cantidad a sacar es MAYOR que el saldo,
      // mostramos un mensaje diciendo que no hay suficiente dinero.
      console.log("❌ No puedo sacar todo eso, no hay suficiente dinero.");
      
    } else {
      // Si la cantidad a sacar es MENOR o IGUAL al saldo,
      // significa que sí se puede sacar el dinero.
      // Mostramos un mensaje indicando cuánto dinero queda después de sacar.
      console.log("✅ Hay suficiente dinero. En tu cuenta quedan:", this.saldo - this.cantidad);
    }
  }
}

// 🔹 Aquí creamos un "nuevo cajero" (un objeto usando la clase).
// Le decimos que el saldo es 300 y que queremos sacar 100.
// Esto ejecuta el "constructor" de arriba, que guarda esos datos dentro del objeto.
const miCajero = new cajero(300, 100);

// 🔹 Ahora le pedimos al cajero que ejecute su acción "saldoCantidad".
// Esto hará que se ejecute el código del método y se muestre el resultado en la consola.
miCajero.saldoCantidad();

// 💬 Resultado esperado en la consola:
// ✅ Hay suficiente dinero. En tu cuenta quedan: 200
