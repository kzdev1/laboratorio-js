//como usar o map

const precos = [10, 20, 30];

const novosPrecos = precos.map((e) => e + 5)

console.log (novosPrecos)

//como usar o filter

const idades = [12, 18, 25, 15, 30];

const demaior = idades.filter((e) => e >= 18)

console.log (demaior)

//como usar o reduce

const pontos = [10, 20, 30, 40];

const total = pontos.reduce((caixa, e) => caixa + e, 0)

console.log(total)