const saludoBienvenida = "¡Hola! Vamos a conocerte un poco mejor.";
alert(saludoBienvenida);

const nombre = prompt("Ingresá tu nombre:");
const apellido = prompt("Ingresá tu apellido:");
const gustosPersonales = prompt("¿Cuáles son tus gustos personales o hobbies favoritos?");
const serieFavorita = prompt("¿Cuál es tu serie, anime o peli favorita?");
const comidaFavorita = prompt("¿Cuál es tu comida favorita?");


let edad = parseInt(prompt("¿Cuántos años tenés? (Te lo pido para calcular cuántos años vas a tener dentro de 10 años en el futuro):"));
let primosMaternos = parseInt(prompt("¿Cuántos primos tenés por parte de tu familia materna?"));
let primosPaternos = parseInt(prompt("¿Cuántos primos tenés por parte de tu familia paterna?"));

let peso = parseFloat(prompt("¿Cuánto pesás en kg? (usá punto para los decimales, ej: 65.5)"));
let pesoMochila = parseFloat(prompt("¿Cuánto pesa tu mochila en kg? (usá punto para los decimales, ej: 2.5)"));


let totalPrimos = primosMaternos + primosPaternos;
let edadEnDiezAnios = edad + 10;
let pesoTotal = peso + pesoMochila;

const nombreCompleto = nombre + " " + apellido;
const mensajeGustos = "Nombre completo:" + " " + nombreCompleto + "." + "\n" +
                      "Gustos personales:" + " " + gustosPersonales + "." + "\n" +
                      "Serie/Peli favorita:" + " " + serieFavorita + "." + "\n" +
                      "Comida favorita:" + " " + comidaFavorita + ".";

const mensajeDatos = "Edad ingresada:" + " " + edad + " " + "años (en 10 años vas a tener" + " " + edadEnDiezAnios + " " + "años)." + "\n" +
                     "Peso ingresado:" + " " + peso + " " + "kg." + "\n" +
                     "Peso de la mochila ingresado:" + " " + pesoMochila + " " + "kg." + "\n" +
                     "Peso total (vos + mochila):" + " " + pesoTotal + " " + "kg.";

const mensajeFamilia = "Primos maternos:" + " " + primosMaternos + "." + "\n" +
                       "Primos paternos:" + " " + primosPaternos + "." + "\n" +
                       "Total de primos:" + " " + totalPrimos + ".";

console.log("Perfil y gustos:\n" + mensajeGustos); 
console.log("Edad y peso:\n" + mensajeDatos);
console.log("Familia:\n" + mensajeFamilia);

alert(mensajeGustos + "\n\n" + mensajeDatos + "\n\n" + mensajeFamilia);