let n=1, iniciales=""
function inicialesC(empleado){
    iniciales=""
    for(let c=0;c<empleado.cargo.length;c++){
        if(empleado.cargo[c] >= 'A' && empleado.cargo[c] <= 'Z'){
                    empleado.cargo[c+1].toUpperCase()
            iniciales+=empleado.cargo[c]+"."
        }
    }
}
/*Obtener iniciales del cargo de un empleado
 Descripción:
Dado un objeto con el cargo de un empleado, obtener sus iniciales.
Entrada:
empleado = {"cargo": "Director General Académico"}
Proceso:
Dividir el texto en palabras (split()).
Tomar la primera letra de cada palabra y concatenar con puntos.
Salida:
D.G.A.
*/
function inicialesCargo(){
    //let empleado={cargo:"Director General Académico"}
    let cargo=""
    let empleado={cargo: prompt(`Ingrese el cargo del empleado ${n}`)}
    inicialesC(empleado)
    console.log(iniciales)
}
// if(/[A-Z]/.test(nomCpt[c])){
        // resl+=nomCpt[c]+`.`;
    // }
// debugger
// inicialesCargo()
/*---------------------------------------------------------------------------------------------
 Obtener iniciales de cargos de varios empleados
Entrada:
empleados = [
    {"cargo": "Director General Académico"},
    {"cargo": "Jefe de Laboratorio"},
    {"cargo": "Asistente Administrativo"}
]
Proceso:
Dividir cargo en palabras.
Tomar la inicial de cada palabra.
Salida:
Director General Académico → D.G.A.  
Jefe de Laboratorio → J.D.L.  
Asistente Administrativo → A.A.  */
function inicialesCargosEmpleados(){
    // empleados = [
    // {cargo: "Director General Académico"},
    // {cargo: "Jefe De Laboratorio"},
    // {cargo: "Asistente Administrativo"}]
    let empleados=[]
    for(let p=0;p<3;p++){
        empleados.push({cargo: prompt(`Ingrese el cargo del empleado ${p+1}`)})
    }
    for(let c=0; c<empleados.length;c++){
        inicialesC(empleados[c])
        console.log(`${empleados[c].cargo} -> ${iniciales}`)
    }
}
debugger
inicialesCargosEmpleados()