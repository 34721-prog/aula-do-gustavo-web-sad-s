// Lista de escolas com nome e imagem local
const LanternasVerdes = [
    { nome: "Colégio Jardin's", imagem: "imagens/colegio-jardins.png" },
    { nome: "Oficina do Estudante", imagem: "imagens/oficina-do-estudante.png" },
    { nome: "Educação Adventista", imagem: "imagens/educacao-adventista.png" },
    { nome: "Instituto Educacional Raphael Di Santo", imagem: "imagens/raphael-di-santo.png" },
    { nome: "Colégio Pedro e Rafael", imagem: "imagens/pedro-e-rafael.png" },
    { nome: "Colégio Batista Agape", imagem: "imagens/agape.png" },
];

// Começa todos os votos zerados
const votos = new Array(EScolas.length).fill(0);