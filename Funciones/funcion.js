semana();
function semana(){

    const week = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];
    const contador = document.getElementById("contador")
    for (let i = 0; i <= week.length-1; i++) {
        setTimeout(() => {
    
            contador.textContent = week[i]
            console.log("contador del ciclo for: ", i)
        }, 1000 * i)
    }
}