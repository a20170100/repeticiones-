document.writeln("<h1>CLASE 2: BUCLES EN JS</h1>")
document.writeln("FUNCION FOR <br>")

for(let i=1;i<=5;i++){
    document.writeln("hola#"+i+"<br>")
}
document.writeln("<br> JUAN 23 VECES <br>")
for(let i=1;i<=23;i++){
    document.writeln("Juan "+i+"<br>")
}
document.writeln("<br> TODOS LOS NUMEROS DE DOS CIFRAS <br>")
for(let i=10;i<=99;i=i+1){
    document.writeln(i)
}
document.writeln("<br><br> NUMEROS PARES MENORES A 100 <br>")
for(let i=0;i<=98;i=i+2){
    document.writeln(i)
}

document.writeln("<br><br> NUMEROS IMPARES MENORES A 100 <br>")
for(let i=1;i<=99;i=i+2){
    document.writeln(i)
}
document.writeln("<br><br> NUMEROS IMPARES MENORES A 100 <br>")
for(let i=0;i<=50;i=i+1){
    if(i%2==0){
        document.writeln(i+ " Par<br>")}
        else{
            document.writeln(i+" Impar<br>")
        }
    }
document.writeln("<br>EJERCICIO INTEGRADOR<br>")
document.writeln("10 PRIMEROS MULTIPLOS<br>")
let number = parseInt(prompt("Ingresa el numero: "))
document.writeln("El numero elejido es "+number+"<br>")
for(let i=0;i<=10;i=i+1){
    document.writeln(i*number)
}

    
