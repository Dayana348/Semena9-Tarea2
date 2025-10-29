function compararLogitud(empleado){
    if(empleado.length===2){
        let num1=empleado[0].nombre.length
        let num2=empleado[1].nombre.length
        if(num1===num2){
            console.log(`Los dos empleadores '${empleado[0].nombre}' y '${empleado[1].nombre}' tienen la misma cantidad de caracteres`)
        }else{if(num1>num2){
            console.log(`El empleado con el nombre más largo es '${empleado[0].nombre}' (${num1} letras)`)
        }else{if(num1<num2){
            console.log(`El empleado con el nombre más largo es '${empleado[1].nombre}' (${num2} letras)`)
        }}}
    }else{if(empleado.length===3){
        let num1=empleado[0].ciudad.length
        let num2=empleado[1].ciudad.length
        let num3=empleado[2].ciudad.length
        switch(true){
            case (num1===num2 && num2===num3):
                console.log(`las tres cuidades '${empleado[0].ciudad}', '${empleado[1].ciudad}' y '${empleado[2].ciudad}' tienen ${num3} caracteres `)
                break;
            case (num1===num2 && num1>num3):
                console.log(`las dos cuidades '${empleado[0].ciudad}' y '${empleado[1].ciudad}' tienen ${num1} caracteres`)
                break;
            case (num1===num3 && num1>num2):
                console.log(`las dos cuidades '${empleado[0].ciudad}'y '${empleado[2].ciudad}' tienen ${num1} caracteres`)
                break;
            case (num2===num3 && num2>num1):
                console.log(`las dos cuidades '${empleado[1].ciudad}'y '${empleado[2].ciudad}' tienen ${num2} caracteres`)
                break;
            case (num1>num2 && num1>num3):
                console.log(`La ciudad con más letras es '${empleado[0].ciudad}' (${num1} letras)`)
                break;
            case (num2>num1 && num2>num3):
                console.log(`La ciudad con más letras es '${empleado[1].ciudad}' (${num2} letras)`)
                break;
            case (num3>num1 && num3>num2):
                console.log(`La ciudad con más letras es '${empleado[2].ciudad}' (${num3} letras)`)
                break;
            default:
        }
    }}}
/* Comparar longitudes de nombres entre dos empleados
Descripción:
Dado dos objetos empleados, determinar cuál tiene el nombre más largo.
Entrada:
empleado1 = {"nombre": "María", "edad": 28}
empleado2 = {"nombre": "Guillermo", "edad": 35}
Proceso:
Comparar len(empleado1["nombre"]) y len(empleado2["nombre"]).
Salida:
El empleado con el nombre más largo es 'Guillermo' (9 letras).*/
function compararLogitudNombre(){
        // let empleado = [{nombre: "María", edad: 28}, {nombre: "Guillermo", edad: 35}]
        // let empleado1 = {nombre: "María", edad: 28}, 
        // let empleado2 = {nombre: "Guillermo", edad: 35}
    let empleado=[]
    let empleado1 = {nombre: prompt(`Ingrese el nombre 1`), edad: prompt(`Ingrese la edad 1`)}
    let empleado2 = {nombre: prompt(`Ingrese el nombre 2`), edad:prompt(`Ingrese la edad 2`)}
    empleado=[empleado1, empleado2]
    compararLogitud(empleado)
}
// debugger
// compararLogitudNombre()
/*--------------------------------------------------------------------------------------------------------------------------------
Comparar longitudes de ciudades de residencia
Entrada:
empleados = [
    {"nombre": "Carlos", "ciudad": "Milagro"},
    {"nombre": "Andrea", "ciudad": "Guayaquil"},
    {"nombre": "José", "ciudad": "Quito"}
]
Proceso:
Analizar la propiedad ciudad.
Determinar cuál tiene más caracteres.
Salida:
La ciudad con más letras es 'Guayaquil' (9 letras). */
function compararLogitudCiudad(){
    let empleados=[]
        // let empleados = [
        // {nombre: "Carlos", ciudad: "Milagro"},
        // {nombre: "Andrea", ciudad: "Guayaquil"},
        // {nombre: "José", ciudad: "Quito"}]
        let numEmpleados=3
    for(let c=0;c<numEmpleados;c++){
        empleados.push({nombre: prompt(`Ingrese el nombre del empleado ${c+1}`), ciudad: prompt(`Ingrese la ciudad del empleado ${c+1}`)})
    }
    compararLogitud(empleados)
}
debugger
compararLogitudCiudad()