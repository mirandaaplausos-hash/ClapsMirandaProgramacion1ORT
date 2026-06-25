$(function () {
    mostrarProductos();

    carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    mostrarCarrito();
});

function mostrarProductos() {

    $("#catalogo").html("");

    for (var i = 0; i < productos.length; i++) {

        $('#catalogo').append(

            '<div class="col-md-4 mb-4">' +
                '<div class="card h-100">' +

                    '<img src="' + productos[i].imagen + '" class="card-img-top">' +

                    '<div class="card-body">' +

                        '<h5>' + productos[i].nombre + '</h5>' +
                        '<p>' + productos[i].descripcion + '</p>' +
                        '<p><strong>$' + productos[i].precio + '</strong></p>' +

                        '<button class="btn btn-success agregar" data-id="' + productos[i].id + '">Agregar</button>' +

                    '</div>' +
                '</div>' +
            '</div>'

        );
    }
}

var carrito = [];

$(document).on("click", ".agregar", function () {

    var id = $(this).data("id");

    var producto = productos.find(p => p.id == id);

    carrito.push(producto);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
});

function mostrarCarrito() {

    $("#carrito").html("");

    if (carrito.length === 0) {
        $("#carrito").html("<p>No hay productos en el carrito</p>");
        return;
    }

    var total = 0;

    carrito.forEach(function (p, i) {

        total += p.precio;

        $("#carrito").append(
            "<div>" +
            p.nombre + " - $" + p.precio +
            " <button class='eliminar btn btn-sm btn-danger' data-index='" + i + "'>X</button>" +
            "</div>"
        );

    });

    $("#carrito").append("<hr><h5>Total: $" + total + "</h5>");
}

$(document).on("click", ".eliminar", function () {

    var index = $(this).data("index");

    carrito.splice(index, 1);

    localStorage.setItem("carrito", JSON.stringify(carrito));

    mostrarCarrito();
});
