// funcion para llenar la tabla
function llenarTabla(data){
    let html = '';
    data.forEach(row => {
        html += `
        <tr>
            <td>${row.id}</td>
            <td class="text-center">${row.name}</td>
            <td>${row.species}</td>
            <td>${row.status}</td>
            <td>
            <button class="btn btn-primary btnVer" data-id="${row.id}"><i class="fa-solid fa-eye"></i></button>
            </td>
        </tr>
        `;
    });
    document.getElementById('datos').innerHTML = html;
}

// Aqui hacemos la peticion a la API 
// por medio de fetch y llenar la funcion de llenar tabla
$(document).on("click", "#mostrar", function(){
    fetch("https://rickandmortyapi.com/api/character")
    .then(response => response.json())
    .then(data => {
        data = data.results; 
        llenarTabla(data)
    })
});


// Aqui estamos haciendo un evento para mostrar la modal con los detalles del personaje
$(document).on("click", ".btnVer", function(){
    let id = $(this).attr("data-id");
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
    .then(response => response.json())
    .then(personaje => {
        // aqui llenamos la modal con los datos del personaje
        document.getElementById("personajeImagen").src = personaje.image;
        document.getElementById("personajeNombre").innerText = personaje.name;
        document.getElementById("personajeEstado").innerText = personaje.status;
        document.getElementById("personajeEspecie").innerText = personaje.species;
        document.getElementById("personajeGenero").innerText = personaje.gender;
        document.getElementById("personajeOrigen").innerText = personaje.origin.name;
        document.getElementById("personajeUbicacion").innerText = personaje.location.name;
        document.getElementById("personajeTipo").innerText = personaje.type ? personaje.type : "No Tiene";

        // aqui mostramos la modal
        let modal = new bootstrap.Modal(document.getElementById('modalpersonaje'));
        modal.show();
    })
});


