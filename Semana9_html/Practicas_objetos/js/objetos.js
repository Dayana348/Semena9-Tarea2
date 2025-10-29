let numeros=[2,4,6]
//           0 1 2
let nombres=["Ana","Luis","Juan"]
//         0      1      2
let productos=[{nombre:"Camisa",precio:20}, {nombre:"Pantalon",precio:30}]
//                  0                     1
// nume="10"
// nume=parseInt(nume) // 10
// alert(numeros)
// alert(nombres)
// alert(JSON.stringify(productos))
// alert(numeros[0])
// alert(nombres[0])
// alert(JSON.stringify(productos[0]))
// alert(productos[0].nombre)
productos=[]// productos como variable global
// una variale global es visible en todas las funciones
function agregarProducto(nombre,precio, stock){
    // dentro de la funcion se declara varibale locals
    // las variables locales solo son visibles dentro de la funcion
    // let prod={nombre:"leche",precio:1.5}
    // let prod={nombre,precio} //ES6
    let prod={nombre:nombre,precio:precio, stock:stock}
    //console.log(prod,prod.nombre,prod.precio)
    productos.push(prod)
    //console.log(productos,productos[0],productos[0].nombre)
}
function mostrarProductos(){
    console.log("Listado de producto")
    for (let c=0;c<productos.length;c++){
        //console.log(c, productos[c])
        console.log(productos[c],productos[c].nombre, productos[c].precio, productos[c].stock)
    }
}
function mostrarProductosInvertido(){
    for (let c=productos.length-1;0<=c;c--){
        console.log(c, productos[c])
        console.log(productos[c].nombre, productos[c].precio, productos[c].stock)
    }
}
function bucarProducto (nombre){
    for(let i=0; i<productos.length;i++){
        if(productos[i].nombre.toLoLowerCase() === nombre.toLoLowerCase()){
            return productos[i];
        }
    }
    return null
}
function incrementarPresio(nombre, incremento){
    let prod=bucarProducto(nombre)
    if(prod!=null){
        prod.precio+=incremento
        console.log("Producto")
        mostrarProductos()
}else{
    console.log("Producto no se encontro, por lo tanto no se actualizo")
}
}
//debugger
/*let nom=prompt("Nombre del producto")
let pre=prompt("Precio del producto")
pre=parseFloat(pre)
agregarProducto(nom,pre)*/
agregarProducto("Aceite",1.5,100)
agregarProducto("Coca cola",2,500)
agregarProducto("Pepsi",1.75,200)
//mostrarProductos()
//mostrarProductosInvertido()
                    //let producto = bucarProducto("Pepsi")
                    //if(producto!=null){
                    //    console.log("Producto encontrado ", producto, producto.nombre, producto.precio, producto.stock)
                    //}else{
                    //    console.log("Producto no encontrado")
                    //}
//console.log(prod) error prod no existe aqui es local
incrementarPresio("Coca cola", 0.50)