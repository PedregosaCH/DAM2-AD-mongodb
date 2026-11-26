// ============================================================
// DAM2 - ACCESO A DATOS
// PRACTICA MONGODB - TIENDA ONLINE
// Ejecutar con mongosh.
// ============================================================
// Nombre: Daniel Pedregosa
// Fecha: 26/11/2026
//
// Escribe debajo de cada enunciado la consulta correspondiente.
// Utiliza la chuleta de MongoDB como referencia.
// ============================================================

// BLOQUE 1. EXPLORACIÓN DE LA BASE DE DATOS
// ============================================================

// 1. Muestra todas las bases de datos disponibles.
db.adminCommand({ listDatabases: 1, nameOnly: true });

// 2. Selecciona la base de datos `tienda`.
db = db.getSiblingDB("tienda");
var productos = db.getCollection("productos");
var practicas = db.getCollection("productos_practica");

// 3. Lista todas sus colecciones.
db.getCollectionNames();

// 4. Averigua cuantos documentos tiene cada coleccion.
db.getCollectionNames().forEach(function (nombre) {
    print(nombre + ": " + db.getCollection(nombre).countDocuments());
});

// 5. Muestra todos los productos registrados.
productos.find({});

// 6. Obtiene un unico producto.
productos.findOne({});

// 7. Descubre que categorias de productos existen.
productos.distinct("categoria");

// 8. Muestra unicamente el nombre y el precio, sin el _id.
productos.find({}, { _id: 0, nombre: 1, precio: 1 });

// BLOQUE 2. CONSULTAS Y FILTROS
// ============================================================

// 9. Busca todos los productos de informatica.
productos.find({ categoria: "informatica" });

// 10. Encuentra los productos cuyo precio sea superior a 100 euros.
productos.find({ precio: { $gt: 100 } });

// 11. Busca productos entre 50 y 500 euros, ambos incluidos.
productos.find({ precio: { $gte: 50, $lte: 500 } });

// 12. Localiza los productos que no tienen stock.
productos.find({ stock: 0 });

// 13. Stock superior a 10 unidades y precio inferior a 100 euros.
productos.find({ stock: { $gt: 10 }, precio: { $lt: 100 } });

// 14. Productos de las categorias audio o movil.
productos.find({ categoria: { $in: ["audio", "movil"] } });

// 15. Productos que no pertenecen a la categoria informatica.
productos.find({ categoria: { $ne: "informatica" } });

// 16. Precio inferior a 30 euros o mas de 50 unidades en stock.
productos.find({
    $or: [{ precio: { $lt: 30 } }, { stock: { $gt: 50 } }],
});

// 17. Productos cuyo precio no sea superior a 100 euros.
productos.find({ precio: { $not: { $gt: 100 } } });

// 18. El nombre contiene "movil", sin distinguir mayusculas/minusculas.
productos.find({ nombre: /móvil/i });

// BLOQUE 3. CAMPOS, TIPOS Y ORDENACION
// ============================================================

// 19. Productos que tienen el campo descuento.
productos.find({ descuento: { $exists: true } });

// 20. Productos que no tienen definido el campo descuento.
productos.find({ descuento: { $exists: false } });

// 21. Productos cuyo precio esta almacenado como numero.
productos.find({ precio: { $type: "number" } });

// 22. Productos cuyo precio de venta es superior a su coste.
productos.find({ $expr: { $gt: ["$precio", "$coste"] } });

// 23. Ordena los productos del mas barato al mas caro.
productos.find({}).sort({ precio: 1 });

// 24. Obtiene los tres productos mas caros.
productos.find({}).sort({ precio: -1 }).limit(3);

// 25. Tres productos mas baratos que tengan stock.
productos.find({ stock: { $gt: 0 } }).sort({ precio: 1 }).limit(3);

// 26. Paginas de tres productos, ordenados por _id: paginas 1, 2 y 3.
[1, 2, 3].forEach(function (pagina) {
    print("Pagina " + pagina);
    productos
        .find({})
        .sort({ _id: 1 })
        .skip((pagina - 1) * 3)
        .limit(3)
        .forEach(print);
});

// BLOQUE 4. INSERCION Y ACTUALIZACION
// ============================================================
// IMPORTANTE: trabaja sobre una colección de prácticas.

// 27. Inserta un producto nuevo con codigo, nombre, categoria, precio,
// coste, stock y etiquetas.
practicas.insertOne({
    codigo: "PR001",
    nombre: "Teclado mecanico de practicas",
    categoria: "informatica",
    precio: 79.99,
    coste: 45,
    stock: 8,
    etiquetas: ["gaming", "oficina"],
    valoraciones: [
        { usuario: "ana", nota: 3 },
        { usuario: "luis", nota: 5 },
    ],
});

// 28. Inserta cinco productos adicionales en una unica operacion.
practicas.insertMany([
    {
        codigo: "PR002",
        nombre: "Raton de practicas",
        categoria: "informatica",
        precio: 24.99,
        coste: 12,
        stock: 15,
        etiquetas: ["gaming"],
    },
    {
        codigo: "PR003",
        nombre: "Altavoz de practicas",
        categoria: "audio",
        precio: 39.99,
        coste: 20,
        stock: 0,
        etiquetas: ["audio"],
    },
    {
        codigo: "PR004",
        nombre: "Funda de practicas",
        categoria: "movil",
        precio: 12.5,
        coste: 4,
        stock: 30,
        etiquetas: ["movil", "oficina"],
    },
    {
        codigo: "PR005",
        nombre: "Monitor de practicas",
        categoria: "informatica",
        precio: 149.99,
        coste: 110,
        stock: 6,
        etiquetas: ["oficina"],
    },
    {
        codigo: "PR006",
        nombre: "Cable de practicas",
        categoria: "accesorios",
        precio: 8.99,
        coste: 2,
        stock: 0,
        etiquetas: ["accesorios"],
    },
]);

// 29. Cambia el precio de uno de los productos insertados.
practicas.updateOne({ codigo: "PR001" }, { $set: { precio: 74.99 } });

// 30. Incrementa en 20 unidades su stock.
practicas.updateOne({ codigo: "PR001" }, { $inc: { stock: 20 } });

// 31. Reduce un 10% el precio de todos los productos de una categoria.
practicas.updateMany(
    { categoria: "informatica" },
    { $mul: { precio: 0.9 } },
);

// 32. Anade el campo activo con valor true a todos los productos de prueba.
practicas.updateMany({}, { $set: { activo: true } });

// 33. Cambia el nombre del campo activo por disponible.
practicas.updateMany({}, { $rename: { activo: "disponible" } });

// 34. Elimina el campo disponible de un producto.
practicas.updateOne({ codigo: "PR001" }, { $unset: { disponible: "" } });

// 35. Upsert de P999: actualiza si existe o lo inserta si no existe.
practicas.updateOne(
    { codigo: "P999" },
    {
        $set: {
            nombre: "Producto upsert",
            categoria: "pruebas",
            precio: 19.99,
            coste: 10,
            stock: 5,
            etiquetas: ["practica"],
        },
    },
    { upsert: true },
);

// 36. Sustituye completamente PR002. Al omitir _id, MongoDB conserva el actual.
practicas.replaceOne(
    { codigo: "PR002" },
    {
        codigo: "PR002",
        nombre: "Raton sustituido",
        categoria: "informatica",
        precio: 29.99,
        coste: 14,
        stock: 18,
        etiquetas: ["oficina"],
    },
);

// BLOQUE 5. ELIMINACIÓN
// ============================================================

// 37. Elimina un producto concreto de prueba utilizando su codigo.
practicas.deleteOne({ codigo: "PR006" });

// 38. Elimina todos los productos de prueba cuyo stock sea cero.
practicas.deleteMany({ stock: 0 });

// 39. Crea una coleccion temporal, inserta documentos y la vacia
// sin eliminar la coleccion.
var temporal = db.getCollection("temporal_practica");
if (!db.getCollectionNames().includes("temporal_practica")) {
    db.createCollection("temporal_practica");
}
temporal.insertMany([
    { nombre: "Temporal 1" },
    { nombre: "Temporal 2" },
    { nombre: "Temporal 3" },
]);
temporal.deleteMany({});

// 40. Elimina completamente la coleccion temporal.
temporal.drop();

// BLOQUE 6. ARRAYS Y DOCUMENTOS ANIDADOS
// ============================================================

// 41. Busca productos con la etiqueta gaming.
productos.find({ etiquetas: "gaming" });

// 42. Productos que tienen simultaneamente gaming y oficina.
productos.find({ etiquetas: { $all: ["gaming", "oficina"] } });

// 43. Productos que tienen exactamente dos etiquetas.
productos.find({ etiquetas: { $size: 2 } });

// 44. Anade la etiqueta destacado a un producto.
productos.updateOne(
    { codigo: "P001" },
    { $push: { etiquetas: "destacado" } },
);

// 45. Anade destacado evitando que se duplique.
productos.updateOne(
    { codigo: "P001" },
    { $addToSet: { etiquetas: "destacado" } },
);

// 46. Elimina la etiqueta destacado.
productos.updateOne(
    { codigo: "P001" },
    { $pull: { etiquetas: "destacado" } },
);

// 47. Anade varias etiquetas en una unica operacion, sin duplicados.
productos.updateOne(
    { codigo: "P001" },
    { $addToSet: { etiquetas: { $each: ["oferta", "novedad"] } } },
);

// 48. Anade dos valoraciones al producto P001.
productos.updateOne(
    { codigo: "P001" },
    {
        $push: {
            valoraciones: {
                $each: [
                    { usuario: "ana", nota: 4 },
                    { usuario: "luis", nota: 5 },
                ],
            },
        },
    },
);

// 49. Productos con alguna valoracion de nota igual o superior a 4.
productos.find({ "valoraciones.nota": { $gte: 4 } });

// 50. Usuario ana con nota >= 4 dentro de la misma valoracion.
productos.find({
    valoraciones: { $elemMatch: { usuario: "ana", nota: { $gte: 4 } } },
});

// 51. Modifica a 5 la nota 4 de la valoracion de ana en P001.
productos.updateOne(
    { codigo: "P001" },
    { $set: { "valoraciones.$[valoracion].nota": 5 } },
    {
        arrayFilters: [
            { "valoracion.usuario": "ana", "valoracion.nota": 4 },
        ],
    },
);

// 52. Incrementa las notas de PR001 sin superar el maximo establecido (5).
practicas.updateOne(
    { codigo: "PR001" },
    { $inc: { "valoraciones.$[valoracion].nota": 1 } },
    { arrayFilters: [{ "valoracion.nota": { $lt: 5 } }] },
);

// BLOQUE 7. AGREGACIONES
// ============================================================

// 53. Calcula el número de productos, el precio medio
// y el stock total de cada categoría.
productos.aggregate([
    {
        $group: {
            _id: "$categoria",
            numeroProductos: { $sum: 1 },
            precioMedio: { $avg: "$precio" },
            stockTotal: { $sum: "$stock" },
        },
    },
    { $sort: { _id: 1 } },
]);

// 54. Obtén el precio máximo y mínimo de cada categoría.
productos.aggregate([
    {
        $group: {
            _id: "$categoria",
            precioMaximo: { $max: "$precio" },
            precioMinimo: { $min: "$precio" },
        },
    },
    { $sort: { _id: 1 } },
]);

// 55. Calcula el margen de beneficio de cada producto
// (precio - coste).
productos.aggregate([
    {
        $project: {
            _id: 0,
            nombre: 1,
            categoria: 1,
            margenBeneficio: { $subtract: ["$precio", "$coste"] },
        },
    },
]);

// 56. Calcula el valor total del inventario por categoría
// (precio × stock).
productos.aggregate([
    {
        $group: {
            _id: "$categoria",
            valorInventario: {
                $sum: { $multiply: ["$precio", "$stock"] },
            },
        },
    },
    { $sort: { valorInventario: -1 } },
]);

// 57. Ordena las categorías según su precio medio,
// de mayor a menor.
productos.aggregate([
    {
        $group: {
            _id: "$categoria",
            precioMedio: { $avg: "$precio" },
        },
    },
    { $sort: { precioMedio: -1 } },
]);

// 58. Obtén una lista de los nombres de los productos
// agrupados por categoría.
productos.aggregate([
    {
        $group: {
            _id: "$categoria",
            nombresProductos: { $push: "$nombre" },
        },
    },
    { $sort: { _id: 1 } },
]);

// 59. Descubre qué etiquetas son las más utilizadas.
productos.aggregate([
    { $unwind: "$etiquetas" },
    {
        $group: {
            _id: "$etiquetas",
            usos: { $sum: 1 },
        },
    },
    { $sort: { usos: -1, _id: 1 } },
]);

// 60. Genera un informe que incluya, en una única consulta:
// - El número total de productos.
// - Las estadísticas de productos por categoría.
// - La cantidad de productos en los intervalos de precio:
//   0-50 €, 50-200 € y 200 € o más.
productos.aggregate([
    {
        $facet: {
            totalProductos: [{ $count: "cantidad" }],
            porCategoria: [
                {
                    $group: {
                        _id: "$categoria",
                        numeroProductos: { $sum: 1 },
                        precioMedio: { $avg: "$precio" },
                        stockTotal: { $sum: "$stock" },
                    },
                },
                { $sort: { _id: 1 } },
            ],
            intervalosPrecio: [
                {
                    $project: {
                        intervalo050: {
                            $cond: [
                                { $and: [{ $gte: ["$precio", 0] }, { $lt: ["$precio", 50] }] },
                                1,
                                0,
                            ],
                        },
                        intervalo50200: {
                            $cond: [
                                { $and: [{ $gte: ["$precio", 50] }, { $lt: ["$precio", 200] }] },
                                1,
                                0,
                            ],
                        },
                        intervalo200Mas: {
                            $cond: [{ $gte: ["$precio", 200] }, 1, 0],
                        },
                    },
                },
                {
                    $group: {
                        _id: null,
                        "0-50": { $sum: "$intervalo050" },
                        "50-200": { $sum: "$intervalo50200" },
                        "200 o mas": { $sum: "$intervalo200Mas" },
                    },
                },
            ],
        },
    },
]);

// BLOQUE 8. RELACIONES ENTRE COLECCIONES
// ============================================================

// 61. Muestra cada pedido junto con los datos
// del cliente que lo realizó.
var pedidos = db.getCollection("pedidos");
var clientes = db.getCollection("clientes");
pedidos.aggregate([
    {
        $lookup: {
            from: "clientes",
            localField: "cliente_id",
            foreignField: "_id",
            as: "cliente",
        },
    },
    { $unwind: "$cliente" },
]);

// 62. Obtén todos los pedidos de Ana,
// mostrando también la información del cliente.
pedidos.aggregate([
    {
        $lookup: {
            from: "clientes",
            localField: "cliente_id",
            foreignField: "_id",
            as: "cliente",
        },
    },
    { $unwind: "$cliente" },
    { $match: { "cliente.nombre": /Ana/i } },
]);

// 63. Muestra cada línea de pedido junto con:
// - El nombre del producto.
// - Su precio.
// - La cantidad solicitada.
// - El importe total de esa línea (precio × cantidad).
var nombresLineas = [
    "lineas_pedido",
    "lineas_pedidos",
    "lineas",
    "detalles_pedido",
    "detalles_pedidos",
    "pedido_lineas",
];
var nombreLineas = nombresLineas.find(function (nombre) {
    return db.getCollectionNames().includes(nombre);
});

if (nombreLineas) {
    var lineasPedido = db.getCollection(nombreLineas);
    var lineaEjemplo = lineasPedido.findOne({});
    var campoPedido = lineaEjemplo && lineaEjemplo.pedido_id !== undefined
        ? "pedido_id"
        : "pedidoId";
    var campoProducto = ["producto_id", "codigo_producto", "producto", "codigo"].find(
        function (campo) {
            return lineaEjemplo && lineaEjemplo[campo] !== undefined;
        },
    );
    var campoProductoEnProductos = campoProducto === "codigo_producto" ||
        campoProducto === "codigo"
        ? "codigo"
        : "_id";
    var campoCantidad = lineaEjemplo && lineaEjemplo.cantidad !== undefined
        ? "cantidad"
        : "cantidadSolicitada";
    lineasPedido.aggregate([
        {
            $lookup: {
                from: "pedidos",
                localField: campoPedido,
                foreignField: "_id",
                as: "pedido",
            },
        },
        { $unwind: "$pedido" },
        {
            $lookup: {
                from: "productos",
                localField: campoProducto,
                foreignField: campoProductoEnProductos,
                as: "producto",
            },
        },
        { $unwind: "$producto" },
        {
            $project: {
                _id: 0,
                nombreProducto: "$producto.nombre",
                precio: "$producto.precio",
                cantidad: "$" + campoCantidad,
                importeLinea: {
                    $multiply: ["$producto.precio", "$" + campoCantidad],
                },
            },
        },
    ]);
} else {
    pedidos.aggregate([
        { $unwind: "$lineas" },
        {
            $lookup: {
                from: "productos",
                localField: "lineas.producto_id",
                foreignField: "_id",
                as: "producto",
            },
        },
        { $unwind: "$producto" },
        {
            $project: {
                _id: 0,
                nombreProducto: "$producto.nombre",
                precio: "$producto.precio",
                cantidad: "$lineas.cantidad",
                importeLinea: { $multiply: ["$producto.precio", "$lineas.cantidad"] },
            },
        },
    ]);
}

// 64. Obtén los cinco clientes que más dinero han gastado
// en pedidos no cancelados, mostrando su nombre
// y el importe total gastado.
if (nombreLineas) {
    db.getCollection(nombreLineas).aggregate([
        {
            $lookup: {
                from: "pedidos",
                localField: campoPedido,
                foreignField: "_id",
                as: "pedido",
            },
        },
        { $unwind: "$pedido" },
        { $match: { "pedido.estado": { $ne: "cancelado" } } },
        {
            $lookup: {
                from: "productos",
                localField: campoProducto,
                foreignField: campoProductoEnProductos,
                as: "producto",
            },
        },
        { $unwind: "$producto" },
        {
            $lookup: {
                from: "clientes",
                localField: "pedido.cliente_id",
                foreignField: "_id",
                as: "cliente",
            },
        },
        { $unwind: "$cliente" },
        {
            $group: {
                _id: "$cliente._id",
                nombre: { $first: "$cliente.nombre" },
                importeTotalGastado: {
                    $sum: {
                        $multiply: [
                            "$producto.precio",
                            "$" + campoCantidad,
                        ],
                    },
                },
            },
        },
        { $sort: { importeTotalGastado: -1 } },
        { $limit: 5 },
    ]);
} else {
    pedidos.aggregate([
        { $match: { estado: { $ne: "cancelado" } } },
        { $unwind: "$lineas" },
        {
            $lookup: {
                from: "productos",
                localField: "lineas.producto_id",
                foreignField: "_id",
                as: "producto",
            },
        },
        { $unwind: "$producto" },
        {
            $lookup: {
                from: "clientes",
                localField: "cliente_id",
                foreignField: "_id",
                as: "cliente",
            },
        },
        { $unwind: "$cliente" },
        {
            $group: {
                _id: "$cliente._id",
                nombre: { $first: "$cliente.nombre" },
                importeTotalGastado: {
                    $sum: { $multiply: ["$producto.precio", "$lineas.cantidad"] },
                },
            },
        },
        { $sort: { importeTotalGastado: -1 } },
        { $limit: 5 },
    ]);
}

// BLOQUE 9. ÍNDICES Y RENDIMIENTO
// ============================================================

// 65. Consulta los índices existentes en `productos`.
// Ejecuta una búsqueda por categoría y examina
// su plan de ejecución con explain("executionStats").
productos.getIndexes();
productos.find({ categoria: "informatica" }).explain("executionStats");

// 66. Crea un índice compuesto sobre `categoria` y `precio`.
// Ejecuta una consulta que filtre por categoría
// y ordene por precio.
// Compara el plan de ejecución antes y después
// de crear el índice.
productos.createIndex({ categoria: 1, precio: 1 });
productos.find({ categoria: "informatica" }).sort({ precio: 1 }).explain("executionStats");

// 67. Crea un índice único sobre `codigo` e intenta
// insertar un producto con un código duplicado.
// Explica qué ocurre.
productos.createIndex({ codigo: 1 }, { unique: true });
try {
    productos.insertOne({
        codigo: "P001",
        nombre: "Codigo duplicado",
        categoria: "pruebas",
        precio: 1,
        coste: 1,
        stock: 0,
    });
} catch (error) {
    print("El indice unico impide duplicar el codigo: " + error);
}

// BLOQUE 10. VALIDACIÓN DE DOCUMENTOS
// ============================================================

// 68. Crea una colección `usuarios` con estas reglas:
// - nombre: obligatorio y de tipo texto.
// - email: obligatorio y de tipo texto.
// - edad: número entre 0 y 120.
// - rol: únicamente `alumno` o `profesor`.
if (db.getCollectionNames().includes("usuarios")) {
    db.getCollection("usuarios").drop();
}
db.createCollection("usuarios", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["nombre", "email", "edad", "rol"],
            properties: {
                nombre: { bsonType: "string" },
                email: { bsonType: "string" },
                edad: { bsonType: "number", minimum: 0, maximum: 120 },
                rol: { enum: ["alumno", "profesor"] },
            },
        },
    },
    validationLevel: "strict",
    validationAction: "error",
});
var usuarios = db.getCollection("usuarios");

// 69. Comprueba las reglas de validación:
// - Intenta insertar un usuario sin email.
// - Intenta insertar un usuario con edad fuera del intervalo.
// - Intenta insertar un usuario con un rol no permitido.
// - Inserta un usuario válido.
// - Comprueba qué operaciones funcionan y cuáles fallan.
[
    { nombre: "Sin email", edad: 20, rol: "alumno" },
    { nombre: "Edad invalida", email: "edad@test.com", edad: 121, rol: "alumno" },
    { nombre: "Rol invalido", email: "rol@test.com", edad: 20, rol: "admin" },
].forEach(function (usuario, indice) {
    try {
        usuarios.insertOne(usuario);
        print("Prueba " + (indice + 1) + ": NO se esperaba que funcionara");
    } catch (error) {
        print("Prueba " + (indice + 1) + " rechazada: " + error);
    }
});

usuarios.insertOne({
    nombre: "Usuario valido",
    email: "usuario@test.com",
    edad: 20,
    rol: "alumno",
});
usuarios.find({});

// 70. Modifica la validación mediante collMod para añadir
// el campo obligatorio `activo` de tipo booleano.
// Comprueba que la nueva restricción funciona.
db.runCommand({
    collMod: "usuarios",
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["nombre", "email", "edad", "rol", "activo"],
            properties: {
                nombre: { bsonType: "string" },
                email: { bsonType: "string" },
                edad: { bsonType: "number", minimum: 0, maximum: 120 },
                rol: { enum: ["alumno", "profesor"] },
                activo: { bsonType: "bool" },
            },
        },
    },
    validationLevel: "strict",
    validationAction: "error",
});

try {
    usuarios.insertOne({
        nombre: "Sin activo",
        email: "sinactivo@test.com",
        edad: 22,
        rol: "profesor",
    });
    print("Insercion sin activo: NO se esperaba que funcionara");
} catch (error) {
    print("Insercion sin activo rechazada: " + error);
}

usuarios.insertOne({
    nombre: "Activo valido",
    email: "activo@test.com",
    edad: 22,
    rol: "profesor",
    activo: true,
});

// ============================================================
// FIN DE LA PRÁCTICA - 70 EJERCICIOS
// ============================================================
