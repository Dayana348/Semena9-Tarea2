/* Mostrar la tabla de multiplicar del salario
Descripción:
Mostrar la tabla de multiplicar (1 al 10) del salario de un empleado.
Entrada:
empleado = {"nombre": "Luis", "salario": 300}
Proceso:
Ciclo de 1 a 10.
Mostrar salario × i.
Salida:
Tabla del salario (300):
300, 600, 900, 1200, 1500, 1800, 2100, 2400, 2700, 3000  */
function tablaMultiplicar(){
    // let empleado = {nombre: "Luis", salario: 300}
    let empleado = {nombre: prompt(`Ingrese el nombre del empleado`), salario: parseFloat(prompt(`Ingrese el salario del empleado`))}
    let resul=0
    let resp=""
    for(let c=1; c<=10; c++){
        resul = empleado.salario*c
        resp+=resul+", "
    }
    console.log(`Tabla de salario (${empleado.salario})`)
    console.log(`${resp}`)
}
debugger
tablaMultiplicar()