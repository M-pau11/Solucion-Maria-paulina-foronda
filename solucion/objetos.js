// Taller de Investigación sobre Objetos en JavaScript
// Nombre del estudiante: María Paulina Foronda Flórez

// Parte 1: El Mundo de los Objetos

// Investigación #1: Objeto Literal
// 1. Define qué es un objeto literal en JavaScript.
/**
 * Escribe tu explicación aquí:
 * Es una forma sencilla y rápida de crear un objeto, dándole propiedades y valores, encerrados entre llaves.
 */

// 2. Muestra la sintaxis básica para crear un objeto literal.
// Escribe el código aquí
const nombreObjeto = {
  propie1: valor1,
  propie2: valor2,
  propie3: valor3
};


// 3. Crea un objeto literal llamado `computador` con 5 propiedades.
// Escribe el código aquí
const computador = {
  marca: "Lenovo",
  modelo: "Lenovo 3",
  procesador: "Intel Core i5",
  ram: "8GB",
  almacenamiento: "512GB SSD"
};



// Muestra el objeto `computador` en la consola.
console.log(computador);


// Investigación #2: Objeto por Constructor
// 1. Define qué es un objeto por constructor y su diferencia con el literal.
/**
 * Escribe tu explicación aquí:
 * Un objeto por constructor es: Es una función especial que se utiliza para crear objetos del mismo tipo y se invoca con la palabra new. En cambio, el literal se define usando llaves {} y contiene propiedades y valores en el mismo lugar.
 */

// Objeto literal original
const computador = {
  marca: "Lenovo",
  procesador: "Intel Core i5",
  ram: "8GB",
  almacenamiento: "512GB SSD"
};

// 2. Crear un objeto utilizando el constructor new Object()
const computadorPorConstructor = new Object();

// Asignar las propiedades del objeto computador
computadorPorConstructor.marca = "Lenovo";
computadorPorConstructor.procesador = "Intel Core i5";
computadorPorConstructor.ram = "8GB";
computadorPorConstructor.almacenamiento = "512GB SSD";

// Mostrar el objeto en consola
console.log(computadorPorConstructor);


// 3. Crear una función constructora llamada Producto
function Producto(nombre, precio, categoria) {
  this.nombre = nombre;
  this.precio = precio;
  this.categoria = categoria;
}

// Crear dos instancias de Producto
const producto1 = new Producto("Laptop", 2500, "Tecnología");
const producto2 = new Producto("Silla", 750, "Muebles");

// Mostrar las instancias en la consola
console.log("tipo 1 de Producto:", producto1);
console.log("tipo 2 de Producto:", producto2);

