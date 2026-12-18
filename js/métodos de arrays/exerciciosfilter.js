//exercicio 001
const tarefas = [
  { titulo: "Estudar JS", feita: true },
  { titulo: "Lavar louça", feita: false },
  { titulo: "Criar pasta no VS Code", feita: true },
  { titulo: "Dormir cedo", feita: false }
];

const ntarefas = tarefas.filter((item) => item.feita == true).map((item) => item.titulo);  

console.log(ntarefas)






//exercicio 002
const numeros = [1, 4, 7, 10, 13, 16];

const numerospares = numeros.filter((item) => item %2 === 0)

console.log(numerospares)








//exercicio 003  
const alunos = [
  { nome: "Lucas", nota: 8 },
  { nome: "Marina", nota: 5 },
  { nome: "Pedro", nota: 9 },
  { nome: "Julia", nota: 6 }
];

const aprovados = alunos.filter((item) => item.nota >= 7).map((item) => item.nome)

console.log(aprovados)






//exercicio 004 
const pedidos = [
  { id: 1, valor: 120, pago: true },
  { id: 2, valor: 80, pago: false },
  { id: 3, valor: 250, pago: true },
  { id: 4, valor: 50, pago: false }
];

const pagos = pedidos.filter((item) => item.pago == true).map((item) => item.id)

console.log("Pedidos pagos", pagos)