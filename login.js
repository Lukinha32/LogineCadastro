let botao = document.getElementById("btnentrada");
let botaodecadastro = document.getElementById("ircadastro");

botaodecadastro.addEventListener("click", function () {
    window.location.href = "cadastro.html";
});

botao.addEventListener("click", function () {
    let contas = JSON.parse(localStorage.getItem("contas") || "[]");
    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;
    let mensagem = document.getElementById("mensagem");

    if (usuario === "" || senha === "") {
        mensagem.style.display = "block";
        mensagem.textContent = "Preencha todos os campos!";
        mensagem.className = "erro";
        return;
    }

    let usuariovalido = contas.find(conta =>
        conta.usuario === usuario &&
        conta.senha === senha
    );

    if (usuariovalido) {
        localStorage.setItem("usuarioLogado", usuario);
        window.location.href = "bemvindo.html";
    } else {
        mensagem.style.display = "block";
        mensagem.textContent = "Usuário ou senha incorretos";
        mensagem.className = "erro";
    }
});

































