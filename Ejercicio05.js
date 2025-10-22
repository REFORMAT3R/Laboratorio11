let retiro = parseInt(prompt("Ingrese un monto a retirar, ponga número menor o el propio 0 para terminar"));
while(retiro > 0) {
    let billete1 = (retiro - (retiro % 100)) / 100;
    retiro = retiro % 100;
    let billete2 = (retiro - (retiro % 50)) / 50;
    retiro = retiro % 50;
    let billete3 = (retiro - (retiro % 20)) / 20;
    retiro = retiro % 20;
    let billete4 = (retiro - (retiro % 10)) / 10;
    console.log("Billetes de 100: " + billete1);
    console.log("Billetes de 50: " + billete2);
    console.log("Billetes de 20: " + billete3);
    console.log("Billetes de 10: " + billete4);
    retiro = parseInt(prompt("Ingrese un monto a retirar, ponga número menor o el propio 0 para terminar"));
}