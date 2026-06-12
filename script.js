const dicas = [
  "Economize água ao escovar os dentes e tomar banho.",
  "Separe o lixo reciclável sempre que possível.",
  "Evite queimadas e ajude a preservar áreas verdes.",
  "Use menos plástico descartável no dia a dia.",
  "Plante árvores e cuide das plantas ao seu redor.",
  "Apague as luzes quando sair de um ambiente.",
  "Valorize alimentos produzidos de forma sustentável."
];

function mostrarDica() {
  const dica = document.getElementById("dica");
  const numero = Math.floor(Math.random() * dicas.length);
  dica.textContent = dicas[numero];
}
