let n=0;
function cuentaVocales(producto, vocal){
    n=0
     for(let c=0; c<producto.length; c++){
        if(vocal.toLowerCase()===producto[c].toLowerCase()){
            n++;
        }
    }
}
/*Contar apariciones de una vocal en el nombre de un producto
Descripción:
Dado un objeto producto con propiedad nombre, contar cuántas veces aparece una vocal específica.
Entrada:
producto = {"nombre": "Programador", "precio": 100}
vocal = "o"
Proceso:
Recorrer el string producto["nombre"].
Contar las veces que coincide con la vocal.
Salida:
La vocal 'o' aparece 3 veces en 'Programador'.*/
function contarVocal(producto, vocal){
    // producto = {nombre: "Programador", precio: 100}
    // let vocal = "o"

    producto = {nombre: prompt(`Ingrese el nombre del producto`), precio: prompt(`Ingrese el precio del producto`)}
    vocal=prompt(`Ingrese la vocal a buscar`)
    cuentaVocales(producto.nombre, vocal)
    console.log(`La vocal '${vocal}' aparece ${n} veces en '${producto.nombre}'`)
}
// debugger
// contarVocal()
/*-----------------------------------------------------------------------------------------
Contar vocales en nombres de empleados
Entrada:
empleados = [
    {"nombre": "Andrea"},
    {"nombre": "Marcos"},
    {"nombre": "Lucía"}
]
vocal = "a"
Proceso:
Recorrer los objetos.
Contar la vocal en cada nombre.
Salida:
Andrea → 2 veces 'a'  
Marcos → 1 vez 'a'  
Lucía → 1 veces 'a'*/
function contarVocalPersonas(){
    let empleados =[]
        // let empleados = [
        // {nombre: "Andrea"},
        // {nombre: "Marcos"},
        // {nombre: "Lucía"}]
        // let vocal = "a"
        // let numEmpleados=empleados.length
    let numEmpleados = prompt(`Ingrese el número de empleados`)
    for (let n=0;n<numEmpleados;n++){
        empleados.push({nombre: prompt(`Ingrese el nombre del empleado ${n+1}`)})
    }
    let vocal = prompt(`Ingrese la vocal a buscar`)
    for(let c=0;c<numEmpleados;c++){
        cuentaVocales(empleados[c].nombre, vocal)
        console.log(`${empleados[c].nombre} -> ${n} veces '${vocal}'`)
    }
}
debugger
contarVocalPersonas()