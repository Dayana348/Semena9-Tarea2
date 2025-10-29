/*Dado un objeto empleado con las propiedades nombre y edad, contar cuántos caracteres tiene su nombre.
Entrada:
empleado = {"nombre": "Ana", "edad": 25}
Proceso:
Acceder a empleado["nombre"].
Usar len() para obtener la longitud del nombre.
Salida:
El nombre 'Ana' tiene 3 caracteres.
 */
function ContarCaracter(empleado){
    //empleado ={nombre: "Ana", edad: 25}

    empleado ={nombre: prompt(`Ingrese el nombre del empleado`), 
                edad: parseInt(prompt(`Ingrese la edad del empleado`))}
    let con = 0;
    for(let c=0; c<empleado.nombre.length; c++){
        con++
    }
    console.log (`El nombre '${empleado.nombre}' tiene ${con} caracteres`)
}
//debugger
//ContarCaracter()
/*-----------------------------------------------------------------------------------------------
Contar caracteres en nombres de varios empleados
Entrada:
empleados = [
    {"nombre": "Ana", "edad": 22},
    {"nombre": "Santiago", "edad": 30},
    {"nombre": "Rosa", "edad": 27}
]
Proceso:
Recorrer la lista.
Mostrar len(e["nombre"]) para cada empleado.
Salida:
Ana → 3 caracteres  
Santiago → 8 caracteres  
Rosa → 4 caracteres*/
function contarCaracterPersonas(empleados){
    // empleados = [
        // {nombre: "Ana", edad: 22},
        // {nombre: "Santiago", edad: 30},
        // {nombre: "Rosa", edad: 27}
    // ]
    let numPer=prompt(`Ingrese el número de personas`)
    //let numPer=empleados.length;
    for(let c=0; c<numPer;c++){
        //ContarCaracter(empleados[c])
        ContarCaracter()
    }
}
debugger
contarCaracterPersonas()
