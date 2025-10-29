/*Promedio de salarios pares e impares
Entrada:
empleados = [
    {"nombre": "Ana", "salario": 450},
    {"nombre": "Luis", "salario": 500},
    {"nombre": "Carla", "salario": 625},
    {"nombre": "José", "salario": 800},
    {"nombre": "Marta", "salario": 705}
]
Proceso:
Clasificar salarios pares (salario % 2 == 0) e impares.
Calcular el promedio de cada grupo.
Salida:
Promedio de salarios pares: 650.0  
Promedio de salarios impares: 593.33 */
function salarioClasifica(){
    // let empleados = [
    // {nombre: "Ana", salario: 450},
    // {nombre: "Luis", salario: 500},
    // {nombre: "Carla", salario: 625},
    // {nombre: "José", salario: 800},
    // {nombre: "Marta", salario: 705}]
    let empleados=[]
    let numEmpleados=prompt(`Ingrese el número de empleados`)
    for(let p=0;p<numEmpleados;p++){
        empleados.push({nombre: prompt(`Ingrese el nombre del empleado ${p+1}`), salario: parseFloat(prompt(`Ingrese el salario del empleado ${p+1}`))})
    }
    let pares=0, impares=0, promP=0, promI=0
    for(let c=0;c<empleados.length;c++){
        if(empleados[c].salario%2===0){
            pares++
            promP+=empleados[c].salario
        }else{
            impares++
            promI+=empleados[c].salario
        }
    }
    let promedioPares = promP/pares
    let promedioImpares = promI/impares
    console.log(`Promedio de salarios pares: ${promedioPares}`)
    console.log(`Promedio de salarios impares: ${promedioImpares}`)
}
debugger
salarioClasifica()