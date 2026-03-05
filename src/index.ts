import * as readline from 'readline';

class Persona {
    nombre: string;
    estadoCivil: string;
    edad: number;
    sueldo: number;

    constructor(nombre: string, estadoCivil: string, edad: number, sueldo: number) {
        this.nombre = nombre;
        this.estadoCivil = estadoCivil;
        this.edad = edad;
        this.sueldo = sueldo;
    }
}

// Calculamos el monto 
function calcularPrestamo(persona: Persona): string {
    if (persona.estadoCivil === "casado" && persona.edad > 22 && persona.sueldo >= 450 && persona.sueldo <= 600) {
        return "$2000.00";
    } else if (persona.estadoCivil === "casado" && persona.edad > 32 && persona.sueldo >= 601 && persona.sueldo <= 1000) {
        return "$3000.00";
    } else if (persona.estadoCivil === "soltero" && persona.edad > 22 && persona.sueldo >= 400 && persona.sueldo <= 600) {
        return "$2500.00";
    } else if (persona.estadoCivil === "soltero" && persona.edad > 30 && persona.sueldo >= 601 && persona.sueldo <= 1000) {
        return "$3500.00";
    } else if (persona.estadoCivil === "viudo" && persona.edad > 35 && persona.sueldo >= 600 && persona.sueldo <= 1500) {
        return "$4000.00";
    } else {
        return "No califica para ningún tramo de préstamo.";
    }
}


function mostrarInformacion(persona: Persona, monto: string): void {
    console.log(`• ${persona.nombre}, ${persona.estadoCivil} de ${persona.edad} años con un sueldo de $${persona.sueldo.toFixed(2)}`);
    if (monto.startsWith("$")) {
        console.log(`• Se le permite otorgar el prestamos de ${monto}`);
    } else {
        console.log(`• ${monto}`);
    }
}

function solicitarDatos(): void {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    rl.question("Ingrese el nombre completo: ", (nombre) => {
        rl.question("Ingrese el estado civil (casado/soltero/viudo): ", (estadoCivil) => {
            rl.question("Ingrese la edad: ", (edadStr) => {
                rl.question("Ingrese el sueldo: ", (sueldoStr) => {
                    const edad = parseInt(edadStr);
                    const sueldo = parseFloat(sueldoStr);

                    const persona = new Persona(nombre, estadoCivil.toLowerCase(), edad, sueldo);
                    const monto = calcularPrestamo(persona);
                    mostrarInformacion(persona, monto);

                    rl.close();
                });
            });
        });
    });
}


solicitarDatos();

