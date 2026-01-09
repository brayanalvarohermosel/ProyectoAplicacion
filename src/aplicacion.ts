export class Aplicacion
{
    constructor() {}
    /**
     * Funcion que calcula la suma de los cuadrados de los 5 primeros numeros.
     * @returns La suma total de los cuadrados. 
     */
    public SumaCuadrados(): number{
        let suma: number = 0;
        for (let i = 1; i <= 5; i++) {
            suma += i * i;
        }
        return suma;
    }

    /**
     * Funcion que calcula el producto de los 5 primeros numeros de la serie de Fibonacci.
     * @returns El producto total de los 5 primeros numeros de Fibonacci.
     */
    public Fibonacci(): number {
        let a: number = 0, b: number = 1, producto: number = 1;
        for (let i = 1; i <= 5; i++) {
            producto *= b;
            const next: number = a + b;
            a = b;
            b = next;
        }
        return producto;
    }

    /**
     * Funcion que le pide al usuario 5 números, los almacena en un array y devuelve el segundo número más grande 
     * y la posición de dicho número.
     * @param numbers Array de números introducidos por el usuario.
     * @returns El segundo número más grande y su posición en el array.
     */
    public SegundoNumeroMayor(numbers: number[]): { valor: number; posicion: number } {
        let numeros: number[] = [...numbers].sort((a, b) => b - a);
        const segundoMayor: number = numeros[1];
        const posicion: number = numbers.indexOf(segundoMayor);
        return { valor: segundoMayor, posicion };
    }

    /**
     * Funcion que le pide al usuario por 5 ciudades y sus poblaciones correspondientes,
     * y devuelve la ciudad con mayor y menor población.
     * @param ciudades Array de nombres de ciudades.
     * @param poblaciones Array de poblaciones correspondientes a las ciudades.
     * @return La ciudad con mayor y menor población.
     */
    public CiudadesYPoblaciones(ciudades: string[], poblaciones: number[]): { mayor: { ciudad: string; poblacion: number }; menor: { ciudad: string; poblacion: number } } {
        let mayorPoblacion: number = Math.max(...poblaciones);
        let menorPoblacion: number = Math.min(...poblaciones);
        let ciudadMayor: string = ciudades[poblaciones.indexOf(mayorPoblacion)];
        let ciudadMenor: string = ciudades[poblaciones.indexOf(menorPoblacion)];
        return {
            mayor: { ciudad: ciudadMayor, poblacion: mayorPoblacion },
            menor: { ciudad: ciudadMenor, poblacion: menorPoblacion }
        };
    }

    /**
     * Funcion que le pide al usuario 5 numeros, los almacena en un array y devuelve los numeros primos que hay en el array.
     * @param numbers Array de numeros introducidos por el usuario.
     * @returns Array de numeros primos que hay en el array.
     */
    public NumerosPrimos(numbers: number[]): number[] {
        const esPrimo = (num: number): boolean => {
            if (num <= 1) return false;
            for (let i = 2; i <= Math.sqrt(num); i++) {
                if (num % i === 0) return false;
            }
            return true;
        };
        return numbers.filter(esPrimo);
    }

    /**
     * Funcion que le pide al usuario las horas trabajadas y la tarifa por hora de 5 empleados,
     * guardandolas en dos arrays, calculandolas y mostrando el total de cada empleado.
     * @param horas Array de horas trabajadas por cada empleado.
     * @param tarifas Array de tarifas por hora de cada empleado.
     * @returns Array con el sueldo total de cada empleado.
     */
    public SueldoTotal(horas: number[], tarifas: number[]): number[] {
        let sueldos: number[] = [];
        for (let i = 0; i < horas.length; i++) {
            sueldos.push(horas[i] * tarifas[i]);
        }
        return sueldos;
    }
    
    /**
     * Funcion que le pide al usuario la edad de 5 personas, las guarda en un array y 
     * las muestra ordenadas de forma ascendente.
     * @param edades Array de edades introducidas por el usuario.
     * @returns Array de edades ordenadas de forma ascendente.
     */
    public OrdenarEdades(edades: number[]): number[] {
        return edades.sort((a, b) => a - b);
    }
    
    /**
     * Funcion que le pide al usuario la altura (metros) de 5 árboles, las guarda en un array,
     * calula la altura media y devuelve cuántos árboles superan dicha altura media.
     * @param alturas Array de alturas de los árboles.
     * @returns Número de árboles que superan la altura media.
     */
    public AlturasDeArboles(alturas: number[]): number {
        const sumaAlturas = alturas.reduce((sum, altura) => sum + altura, 0);
        const alturaMedia = sumaAlturas / alturas.length;
        const contadorSuperanMedia = alturas.filter(altura => altura > alturaMedia).length;
        return contadorSuperanMedia;
    }

}