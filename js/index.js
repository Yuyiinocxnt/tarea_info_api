const cajita = document.getElementById("cajita");

async function obtenerUsuario() {
    const respuesta = await fetch("https://randomuser.me/api/");
    const datos = await respuesta.json();

    const usuario = datos.results[0];

    cajita.innerHTML = `
        <img src="${usuario.picture.large}" width="400">
        <h2>${usuario.name.first} ${usuario.name.last}</h2>
        <p>${usuario.email}</p>
        <p>${usuario.location.country}</p>
        <button id="btn">Nuevo usuario</button>
    `;

    document.getElementById("btn").addEventListener("click", obtenerUsuario);
}

obtenerUsuario();