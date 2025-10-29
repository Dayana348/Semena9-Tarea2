let nomInv=""
function invertir(persona){
    nomInv=""
    for(let c=persona.length-1; c>=0; c--){
        nomInv += persona[c]
    }
}
/* Invertir el nombre de una persona
Descripción:
Dado un objeto persona, invertir los caracteres de su nombre.
Entrada:
persona = {"nombre": "Carlos", "edad": 30}
Proceso:
Usar slicing: persona["nombre"][::-1].
Salida:
Nombre invertido: solraC
*/
function nombreInvertido(){
        // let persona = {nombre: "Carlos", edad: 30}
        // let nomR ="";
    let persona = {nombre: prompt(`Ingrese el nombre de la persona`), edad: prompt(`Ingrese la edad de la persona`)}
    invertir(persona.nombre)
    console.log(`Nombre invertido: ${nomInv}'`)
}
// debugger
// nombreInvertido()
/*----------------------------------------------------------------------------------------------------------------
 Invertir los nombres de empleados
Entrada:
empleados = [
    {"nombre": "Luis"},
    {"nombre": "Carmen"},
    {"nombre": "Pedro"}
]
Proceso:
Para cada empleado, invertir el texto del nombre.
Salida:
Luis → siuL  
Carmen → nemraC  
Pedro → ordeP */
function invertirNombres(){
    let empleados=[]
        // let empleados = [
        // {nombre: "Luis"},
        // {nombre: "Carmen"},
        // {nombre: "Pedro"}]
        // let numNombres=empleados.length
    let numNombres=prompt(`Ingrese el número de nombres`)
    for(let n=0;n<numNombres;n++){
        empleados.push({nombre: prompt(`Ingrese el nombre del empleado ${n+1}`)})
    }
    for(let c=0;c<numNombres;c++){
        invertir(empleados[c].nombre)
        console.log(`${empleados[c].nombre} -> ${nomInv}`)
    }
}
debugger
invertirNombres()
