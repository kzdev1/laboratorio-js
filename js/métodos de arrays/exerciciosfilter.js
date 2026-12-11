const tarefas = [
  { titulo: "Estudar JS", feita: true },
  { titulo: "Lavar louça", feita: false },
  { titulo: "Criar pasta no VS Code", feita: true },
  { titulo: "Dormir cedo", feita: false }
];

const ntarefas = tarefas.filter((item) => item.feita == true).map((item) => item.titulo);  

console.log(ntarefas)