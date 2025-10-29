 let n=0, notas=0
 function promedio(variable){
    n=0
     if(variable>=70){
            n++
            notas+=variable
        }
}
// -----------------------------------------------------------------------------------------------------------
let me=0; proMe=0; ne=0; proNe=0
function edad(variable){
    n=0
    if(variable<=0){
        n++
    }else{if(variable>=18){
        me++
        proMe+=variable
    }else{
        ne++
        proNe+=variable
       }}
    }
// ------------------------------------------------------------------------------------------------------------------------------
/*                        11
Promedio de calificaciones mayores a 70 (en empleados)
Descripción:
Dado un conjunto de objetos empleados con notas, calcular el promedio de quienes tienen nota ≥ 70.
Entrada:
empleados = [
    {"nombre": "Ana", "nota": 65},
    {"nombre": "Luis", "nota": 80},
    {"nombre": "Carla", "nota": 90},
    {"nombre": "José", "nota": 50},
    {"nombre": "Marta", "nota": 75}
]
Proceso:
Recorrer empleados.
Sumar notas ≥ 70 y contarlas.
Calcular el promedio.
Salida:
Promedio de notas ≥ 70: 81.67*/
function promedioNotas (){
    // let empleados = [
    // {nombre: "Ana", nota: 65},
    // {nombre: "Luis", nota: 80},
    // {nombre: "Carla", nota: 90},
    // {nombre: "José", nota: 50},
    // {nombre: "Marta", nota: 75}]
    let empleados=[]
    let numEmpleados = prompt(`Ingrese el número de empleados`)
    for(let s=0;s<numEmpleados;s++){
        empleados.push({nombre: prompt(`Ingrese el nombre del empleado ${s+1}`), nota: parseInt(prompt(`Ingrese las notas del empleado ${s+1}`))})
    }
    for (let c=0;c<empleados.length;c++){
       promedio(empleados[c].nota)
    }
    let resul = notas/n
    console.log(`Promedio de notas >= 70: ${resul}`)
}
// debugger
// promedioNotas()
// ----------------------------------------------------------------------------------------------------------------------------------------------------
/*                         12
Contar empleados con edad negativa o inválida
Descripción:
Detectar si hay edades erróneas (negativas o nulas) en una lista de empleados.
Entrada:
empleados = [
    {"nombre": "Ana", "edad": 22},
    {"nombre": "Luis", "edad": -5},
    {"nombre": "Carla", "edad": 0}
]
Proceso:
Contar edades ≤ 0.
Salida:
Cantidad de edades inválidas: 2 */
function edadesInvalidad(){
    // let empleados= [
    // {nombre: "Ana", edad: 22},
    // {nombre: "Luis", edad: -5},
    // {nombre: "Carla", edad: 0}]
    let empleados =[]
    let numEmpleados = prompt(`Ingrese el número de empleados`)
    for(let s=0;s<numEmpleados;s++){
        empleados.push({nombre: prompt(`Ingrese el nombre del empleado ${s+1}`), edad: parseInt(prompt(`Ingrese la edad del empleado ${s+1}`))})
    }
    for(let c=0;c<empleados.length;c++){
        edad(empleados[c].edad)
    }
    console.log(`Cantidad de edades inválidas: ${n}`)
}
// debugger
// edadesInvalidad()
// -------------------------------------------------------------------------------------------------------------------------------------------------------------------------
/*                      13
 Promedio de edad: mayores vs menores de edad
Entrada:
empleados = [
    {"nombre": "Ana", "edad": 17},
    {"nombre": "Luis", "edad": 20},
    {"nombre": "Carla", "edad": 35},
    {"nombre": "José", "edad": 15},
    {"nombre": "Marta", "edad": 18}
]
Proceso:
Separar mayores (≥ 18) y menores (< 18).
Calcular promedios respectivos.
Salida:
Promedio de mayores: 24.33  
Promedio de menores: 16.00 */
function mayoresVSmenores(){
    // let empleados = [
    // {nombre: "Ana", edad: 17},
    // {nombre: "Luis", edad: 20},
    // {nombre: "Carla", edad: 35},
    // {nombre: "José", edad: 15},
    // {nombre: "Marta", edad: 18}]
    let empleados=[]
    let numEmpleados = prompt(`Ingrese el número de empeados`)
    for(let p=0;p<numEmpleados;p++){
        empleados.push({nombre: prompt(`Ingrese el nombre del empleado ${p+1}`), edad: parseFloat(prompt(`Ingrese la edad del empleado ${p+1}`))})
    }
    for(let c=0; c<empleados.length;c++){
        edad(empleados[c].edad)
    }
    let promedioMe = proMe/me
    let promedioNe = proNe/ne
    console.log(`Promedio de mayores: ${promedioMe}`)
    console.log(`Promedio de menores: ${promedioNe}`)
}
debugger
mayoresVSmenores()