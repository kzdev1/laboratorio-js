//exercicios 001
const gastos = [25, 15, 40, 20];    

const ngastos = gastos.reduce((acc, item) => acc + item, 0);        

console.log(ngastos);



//exercicios 002    
const itens = [
  { nome: "Caderno", preco: 20, qtd: 3 },
  { nome: "Caneta", preco: 5, qtd: 4 }
];  

const nitens = itens.reduce((acc, item) => acc + (item.preco * item.qtd), 0)

console.log("Total =", nitens)



//exercicios 003    
const vendas = [
  { produto: "Teclado", valor: 150, concluida: true },
  { produto: "Mouse", valor: 90, concluida: false },
  { produto: "Headset", valor: 200, concluida: true }
];

const concluidas = vendas.filter((item) => item.concluida == true).reduce((acc, item) => acc + item.valor, 0);  

console.log(concluidas)