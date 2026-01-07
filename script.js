const celular = {
    propietario: "Estudiante Frontend",
    agenda: [
        { nombre: "Mamá", numero: "123456" },
        { nombre: "Papá", numero: "654321" },
        { nombre: "Elba Lazo", numero: "564655" },
        { nombre: "Alan Brito", numero: "654545" }
    ],

    //@param {string} numeroBuscado
    //@return {string} nombre del contacto o "Número desconocido"

    identificarNumero: function(numeroBuscado) {
        for (let contacto of this.agenda) {
            if (contacto.numero === numeroBuscado) {
                return `Llamando a : ${contacto.nombre}`;
            }
        }
        return "Número desconocido";    
    }       
};

const inputNumero = document.getElementById("numeroEntrante");
const btnLlamar = document.getElementById("btnLlamar");
const pantallaDisplay = document.getElementById("resultado");

btnLlamar.addEventListener('click', () => {
    const valorDigitado = inputNumero.value.trim();

    if (valorDigitado === "") {
        pantallaDisplay.innerText = "Escribe un número primero";
        pantallaDisplay.style.color = "red";
        raturn;
    }

    const respuesta = celular.identificarNumero(valorDigitado);

    pantallaDisplay.innerText = respuesta;
    pantallaDisplay.style.color = "#333";
});