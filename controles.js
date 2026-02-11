const contenedor = document.getElementById('contenedor');

fetch('https://rickandmortyapi.com/api/character/1,2,3,4')
    .then(respuesta => respuesta.json())
    .then(datos => {
        datos.forEach(p => {
            contenedor.innerHTML += `
                <div class="card">
                    <img src="${p.image}">
                    <h3>${p.name}</h3>
                    <p>${p.status} - ${p.species}</p>
                </div>
            `;
        });
    });