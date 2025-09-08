
var listaCarrito = []

function agregarAlCarrito(prod){
    listaCarrito.push(prod)
    localStorage.clear();
    localStorage.setItem("lista", JSON.stringify(listaCarrito));
    
}