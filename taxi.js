// CONJUNTO DE CARRERAS TOMADAS EN EL DÍA
const carreras = [
    { destino: "sjl", cobro: 10, gasolina: 4 },
    { destino: "centro", cobro: 8, gasolina: 3 },
    { destino: "ate", cobro: 20, gasolina: 7 },
];

// FUNCION QUE CALCULA LA GANANCIA

const calcularGanancia = (viaje) => viaje.cobro - viaje.gasolina;
const gananciaTotal = (lista) => {
    let total = 0;
    for (let i = 0; i < lista.length; i++) {
        total += calcularGanancia(lista[i]);
    }
    return total;
};

// LLAMADO DE LA FUNCION PARA MOSTRAR LOS RESULTADOS DE GANANCIAS
const gananciaDelDia = gananciaTotal(carreras);
console.log(`La ganancia del dia de taxi es ${gananciaDelDia}`);
