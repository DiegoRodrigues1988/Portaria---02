function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;
    let errorMsg = document.getElementById("login-error");

    if (user === "admin" && pass === "1234") {
        document.getElementById("login-screen").classList.remove("active");
        document.getElementById("main-screen").classList.add("active");
        errorMsg.textContent = "";
    } else {
        errorMsg.textContent = "Usuário ou senha incorretos!";
    }
}

function logout() {
    document.getElementById("main-screen").classList.remove("active");
    document.getElementById("login-screen").classList.add("active");
}

function showTab(tabId) {
    document.querySelectorAll(".tab-content").forEach(tab => tab.classList.remove("active"));
    document.getElementById(tabId).classList.add("active");
}

// Visitantes
function registrarVisitante() {
    let nome = document.getElementById("visitanteNome").value;
    let status = document.getElementById("visitanteStatus").value;
    if (nome.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = `${nome} - ${status} (${new Date().toLocaleString()})`;
    document.getElementById("listaVisitantes").appendChild(li);

    document.getElementById("visitanteNome").value = "";
}

// Encomendas
function registrarEncomenda() {
    let desc = document.getElementById("encomendaDesc").value;
    if (desc.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = `${desc} - Recebida em ${new Date().toLocaleString()}`;
    document.getElementById("listaEncomendas").appendChild(li);

    document.getElementById("encomendaDesc").value = "";
}

// Veículos
function registrarVeiculo() {
    let marca = document.getElementById("marca").value;
    let modelo = document.getElementById("modelo").value;
    let placa = document.getElementById("placa").value;
    let cor = document.getElementById("cor").value;
    if (marca.trim() === "" || modelo.trim() === "" || placa.trim() === "" || cor.trim() === "") return;

    let li = document.createElement("li");
    li.textContent = `${marca} ${modelo} - Placa: ${placa} - Cor: ${cor} (${new Date().toLocaleString()})`;
    document.getElementById("listaVeiculos").appendChild(li);

    document.getElementById("marca").value = "";
    document.getElementById("modelo").value = "";
    document.getElementById("placa").value = "";
    document.getElementById("cor").value = "";
}
