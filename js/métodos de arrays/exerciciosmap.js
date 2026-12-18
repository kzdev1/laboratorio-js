//exercicio 001

const nomes = ["ana", "carlos", "bia", "diego"];

const nnomes = nomes.map((item) => item[0].toUpperCase() + item.slice(1))

console.log (nnomes)





//exercicio 002   

const precos = [50, 100, 200];

const nprecos = precos.map((item) => item + (item/10))

console.log (nprecos)





//exercicio 003
const personagens = [
  { nome: "Kael", classe: "Mago" },
  { nome: "Lyra", classe: "Arqueira" }
];

const frases = personagens.map((item) => `${item.nome} é ${item.classe}`);

console.log(frases)

