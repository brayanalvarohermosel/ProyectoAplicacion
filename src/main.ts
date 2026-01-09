import * as readline from 'readline';
import { Aplicacion } from './aplicacion';

// Menu de opciones

function printMenu() {
  console.log("\n=== Aplicación ===");
  console.log("1. Suma de cuadrados de 1..N");
  console.log("2. Producto de los primeros N términos de Fibonacci");
  console.log("3. Segundo número más grande: valor y posición");
  console.log("4. Ciudades y poblaciones: ciudad mayor y menor");
  console.log("5. Primos presentes en un vector");
  console.log("6. Sueldo total por empleado (horas y tarifa)");
  console.log("7. Ordenar edades ascendente");
  console.log("8. Alturas de árboles: cuántos superan la media");
  console.log("0. Salir");
}

/**
 * Interfaz readline para la lectura y escritura por consola con el usuario.
 */
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

/**
 * Muestra una pregunta por consola y espera la respuesta del usuario.
 * @param question Pregunta a mostrar al usuario.
 * @returns La respuesta del usuario.
 */
function askUser(question: string): Promise<string> {
  return new Promise(resolve => {
    rl.question(question, answer => resolve(answer));
  });
}

/**
 * Función principal de la aplicación.
 * Controla el flujo del programa mostrando el menú,
 * leyendo la opción elegida por el usuario y ejecutando
 * la operación correspondiente.
 */
async function aplication() {
    // Crear instancia de la aplicación
    const app = new Aplicacion();

    // Bucle principal
    let option = -1;

    // Ejecutar el bucle hasta que el usuario decida salir
    while (option !== 0) {
        // Mostrar menú y leer opción
        printMenu();
        const input = await askUser("Selecciona una opción: ");
        option = parseInt(input);

        // Ejecuta la opción seleccionada
        switch (option) {
            /** 
             * Opcion 0: Salir de la aplicación
             */
            case 0:
                console.log("Saliendo de la aplicación...");
                rl.close();
                break;
            /** 
             * Opcion 1: Suma de los cuadrados de los 5 primeros números
             */
            case 1:
                const sumaCuadrados = app.SumaCuadrados();
                console.log(`La suma de los cuadrados de los 5 primeros números es: ${sumaCuadrados}`);
                break;
            case 2:
            /**
             * Opcion 2: Producto de los 5 primeros números de Fibonacci
             */
                const productoFibonacci = app.Fibonacci();
                console.log(`El producto de los 5 primeros números de Fibonacci es: ${productoFibonacci}`);
                break;
            case 3:
            /**
             * Opcion 3: Segundo número más grande y su posición
             */
                const numerosInput = await askUser("Introduce 5 números separados por espacios: ");
                const numerosArray = numerosInput.split(" ").map(Number);
                const segundoMayor = app.SegundoNumeroMayor(numerosArray);
                console.log(`El segundo número más grande es ${segundoMayor.valor} y su posición es ${segundoMayor.posicion}`);
                break;
            case 4:
            /**
             * Opcion 4: Ciudad con mayor y menor población
             */
                const ciudadesInput = await askUser("Introduce 5 ciudades separadas por comas: ");
                const poblacionesInput = await askUser("Introduce las poblaciones correspondientes separadas por comas: ");
                const ciudadesArray = ciudadesInput.split(",").map(ciudad => ciudad.trim());
                const poblacionesArray = poblacionesInput.split(",").map(num => parseInt(num.trim()));
                const resultadoCiudades = app.CiudadesYPoblaciones(ciudadesArray, poblacionesArray);
                console.log(`Ciudad con mayor población: ${resultadoCiudades.mayor.ciudad} (${resultadoCiudades.mayor.poblacion} ciudadanos)`);
                console.log(`Ciudad con menor población: ${resultadoCiudades.menor.ciudad} (${resultadoCiudades.menor.poblacion} ciudadanos)`);
                break;
            case 5:
            /**
             * Opcion 5: Muestra de numeros primos en una array
             */
                const primosInput = await askUser("Introduce números separados por espacios: ");
                const primosArray = primosInput.split(" ").map(Number);
                const primosEncontrados = app.NumerosPrimos(primosArray);
                console.log(`Números primos encontrados: ${primosEncontrados.join(", ")}`);
                break;
            case 6:
            /**
             * Opcion 6: Cálculo del sueldo total por empleado
             */
                const horasInput = await askUser("Introduce las horas trabajadas de 5 empleados separadas con espacios: ");
                const tarifaInput = await askUser("Introduce las tarifas por hora separadas con espacios: ");
                const horasArray = horasInput.split(" ").map(Number);
                const tarifaArray = tarifaInput.split(" ").map(Number);
                const sueldos = app.SueldoTotal(horasArray, tarifaArray);
                sueldos.forEach((sueldo, index) => {
                    console.log(`Empleado ${index + 1}: Sueldo total = ${sueldo} €`);
                });
                break;
            case 7:
            /**
             * Opcion 7: Ordenar edades de forma ascendente
             */
                const edadesInput = await askUser("Introduce la edad de 5 personas separadas con espacios: ");
                const edadesArray = edadesInput.split(" ").map(Number);
                const edadesOrdenadas = app.OrdenarEdades(edadesArray);
                console.log(`Edades ordenadas de forma ascendente: ${edadesOrdenadas.join(", ")}`);
                break;
            case 8:
            /**
             * Opcion 8: Cantidad de árboles que superan la altura media
             */
                const alturasInput = await askUser("Introduce la altura (metros) de 5 árboles separadas con espacios: ");
                const alturasArray = alturasInput.split(" ").map(Number);
                const cantidadSuperanMedia = app.AlturasDeArboles(alturasArray);
                console.log(`Cantidad de árboles que superan la altura media: ${cantidadSuperanMedia}`);
                break;
            default:
                console.log("Opción no válida. Por favor, intenta de nuevo.");
        }
    }
}

// Iniciar la aplicación
aplication();