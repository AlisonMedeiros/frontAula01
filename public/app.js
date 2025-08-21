document.addEventListener("DOMContentLoaded", () => {
    const names = [
        "Ana Martins",
        "Carlos Souza",
        "Fernanda Lima",
        "João Oliveira",
        "Mariana Costa",
        "Pedro Almeida",
        "Camila Rocha",
        "Lucas Fernandes",
        "Beatriz Gomes"
    ];

    // Obter os elementos do DOM
    const sectionListElement = document.getElementById("list-container");
    const inputListAddElement = document.getElementById("list-add");
    const buttonListAddElement = document.getElementsByClassName("btn")[0];

    // Criar o elemento <ul> que vai conter a lista
    const ulElement = document.createElement("ul");
    ulElement.classList.add("list-names"); // Adicionar uma classe (método recomendado)

    // Inserir a <ul> no container principal da página
    sectionListElement.append(ulElement);

    // Função para criar um item da lista (<li>) com um botão de excluir
    function createListItem(name) {
        // Criar o elemento <li>
        const liElement = document.createElement("li");

        // Criar o botão "Excluir"
        const buttonDeleteElement = document.createElement("button");
        buttonDeleteElement.innerHTML = "<strong>Excluir</strong>";
        
        // Adicionar o evento de clique para o botão "Excluir"
        buttonDeleteElement.addEventListener("click", (event) => {
            onDelete(event);
        });

        // Adicionar o nome e o botão ao elemento <li>
        liElement.append(name, "  ", buttonDeleteElement);

        return liElement;
    }

    // Função para deletar um item da lista
    function onDelete(event) {
        // event.currentTarget se refere ao botão que foi clicado
        // .parentElement se refere ao elemento pai do botão, que é o <li>
        const listItem = event.currentTarget.parentElement;
        listItem.remove(); // Remove o <li> da árvore DOM
    }

    // Popular a lista inicial com os nomes do array
    names.forEach((name) => {
        const liElement = createListItem(name);
        ulElement.append(liElement); // Adicionar o <li> à <ul>
    });

    // Adicionar um evento de clique para o botão "Adicionar"
    buttonListAddElement.addEventListener("click", (event) => {
        event.preventDefault(); // Impede o comportamento padrão do formulário (recarregar a página)

        const inputValue = inputListAddElement.value.trim(); // Pega o valor e remove espaços em branco

        if (inputValue === "") {
            alert("Por favor, digite um nome.");
            return; // Para a execução se o campo estiver vazio
        }

        // Criar um novo item de lista com o valor do input
        const liElement = createListItem(inputValue);
        
        // Adicionar o novo item à lista na página
        ulElement.append(liElement);

        // Limpar o campo de input e focar nele novamente
        inputListAddElement.value = "";
        inputListAddElement.focus();
    });
});