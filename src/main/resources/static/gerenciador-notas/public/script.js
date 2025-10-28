// URL base da nossa API Spring Boot
const API_URL = "http://localhost:8080/notas";
// Chama carregarNotas() assim que o DOM estiver pronto
document.addEventListener("DOMContentLoaded", () => {
    carregarNotas();
});
// Função para carregar (GET) as notas e renderizar na tela
async function carregarNotas() {
    const termoBusca = document.getElementById("busca").value;
    let url = API_URL;
    if (termoBusca) {
        // Se houver busca, adiciona como query param
        url += `?busca=${encodeURIComponent(termoBusca)}`;
    }
    const resposta = await fetch(url);
    const notas = await resposta.json();
    let lista = document.getElementById("listaNotas");
    lista.innerHTML = "";
    notas.forEach(nota => {
        let item = document.createElement("li");
        item.textContent = `${nota.texto} (Criada em: ${nota.data})`;
        let botaoRemover = document.createElement("button");
        botaoRemover.textContent = "Remover";
        // Adiciona o evento de clique para chamar a função de excluir
        botaoRemover.onclick = () => excluirNota(nota.id);
        item.appendChild(botaoRemover);
        lista.appendChild(item);
    });
}
// Função para adicionar (POST) uma nova nota
async function adicionarNota() {
    const texto = document.getElementById("novaNota").value;
    if (!texto) return;
    await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ texto: texto }) // Envia no formato { "texto": "..." } [cite: 259]
    });
    document.getElementById("novaNota").value = "";
    carregarNotas(); // Recarrega a lista
}
// Função para excluir (DELETE) uma nota
async function excluirNota(id) {
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    carregarNotas(); // Recarrega a lista
}
// Função para buscar notas (ligada ao onkeyup do input)
function buscarNotas() {
    // Apenas chama o carregarNotas(), que já sabe como lidar com a busca
    carregarNotas();
}