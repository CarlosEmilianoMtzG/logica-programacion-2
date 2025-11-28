function convertirTemperaturas() {
    let celsius;
    let entrada;

    do {
        entrada = prompt("Ingrese los grados celsius (°C):");
        
        if (entrada === null) {
            console.log("Agrega un número válido.");
            return; // Termina la función
        }

        // Convertir la entrada a número
        celsius = Number(entrada);

        // Validar es inválido si es NaN O la cadena está vacía (solo espacios o nada)
        if (isNaN(celsius) || entrada.trim() === "") {
            console.error(`ERROR: La entrada "${entrada}" no es un valor numérico válido. Intente de nuevo.`);
        }
        
    } while (isNaN(celsius) || entrada.trim() === "");

 

    const kelvin = celsius + 273.15;

    
    const fahrenheit = (celsius * (9 / 5)) + 32;


    console.log(`\n==============================================`);
    console.log(`Conversión de ${celsius}°C`);
    console.log(`==============================================`);
    console.log(`Grados Kelvin (K): ${kelvin}`);
    console.log(`Grados Fahrenheit (°F): ${fahrenheit}`);
    console.log(`==============================================\n`);
}


convertirTemperaturas();