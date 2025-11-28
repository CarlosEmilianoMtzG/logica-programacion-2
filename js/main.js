
        let celsiusInput;
        let outputP;

        document.addEventListener('DOMContentLoaded', () => {
            // Asignamos los elementos una vez que la página está cargada.
            celsiusInput = document.getElementById('celsiusInput');
            outputP = document.getElementById('output');
            
            // Permite la conversión al presionar 'Enter'
            if (celsiusInput) {
                celsiusInput.addEventListener('keypress', function(event) {
                    if (event.key === 'Enter') {
                        convertirTemperaturas();
                    }
                });
            }
        });

        
          //Función principal para convertir la temperatura y actualizar el DOM.
          //Debe ser global para ser llamada por el atributo onclick del botón.
 
        function convertirTemperaturas() {
            // Comprobación de seguridad
            if (!celsiusInput || !outputP) {
                // Si esto se ejecuta, significa que los elementos no están listos. 
                // Esto ayuda a depurar el problema.
                console.error("Los elementos del DOM no están disponibles. Intente recargar.");
                return;
            }

            const entrada = celsiusInput.value.trim();
            const celsius = Number(entrada);

            // Validación de la entrada
            if (entrada === "" || isNaN(celsius)) {
                outputP.className = 'error';
                outputP.textContent = `ERROR: "${entrada}" no es un número válido.`;
                return; // Termina la función si la entrada no es válida
            }


            const kelvin = celsius + 273.15;

            const fahrenheit = (celsius * (9 / 5)) + 32;

            outputP.className = ''; 
            outputP.innerHTML = 
                `<strong>${celsius} °C</strong> equivale a:<br>` +
                `Kelvin (K): ${kelvin} K<br>` +
                `Fahrenheit (°F): ${fahrenheit} °F`;
        }