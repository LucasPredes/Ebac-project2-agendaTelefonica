const form = document.getElementById("form-agenda");
const inputNome = document.getElementById("iptName");
const inputNumero = document.getElementById("iptNumber");
const tbody = document.querySelector("#table-cadastro tbody");

let contatos = JSON.parse(localStorage.getItem("contatos")) || [];

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = inputNome.value.trim();
    let numero = inputNumero.value.trim();

    if (!nome || !numero) {
        alert("Preencha os campos!");
        return;
    }

    // remove tudo que não for número
    numero = numero.replace(/\D/g, "");

    if (numero.length < 10) {
        alert("Número inválido!");
        return;
    }

    const contato = { nome, numero };

    contatos.push(contato);

    salvar();
    render();

    form.reset();
});

function salvar() {
    localStorage.setItem("contatos", JSON.stringify(contatos));
}

function render() {
    tbody.innerHTML = "";

    contatos.forEach((contato, index) => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${contato.nome}</td>
            <td>${formatarNumero(contato.numero)}</td>
            <td>
                <button onclick="remover(${index})">Excluir</button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

function remover(index) {
    contatos.splice(index, 1);
    salvar();
    render();
}

// formata tipo (21) 99999-9999
function formatarNumero(num) {
    return num.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
}

// carrega ao abrir
render();