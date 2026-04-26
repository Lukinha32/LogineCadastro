let botaovoltar = document.getElementById("botaodevoltar");

if (botaovoltar) {
    botaovoltar.addEventListener("click", function () {
        window.location.href = "index.html";
    });

}

let botaodecadastrar = document.getElementById("btncadastro");

if (botaodecadastrar) {

    botaodecadastrar.addEventListener("click", function () {

        let usuario = document.getElementById("usuariocadastro").value
        let senha = document.getElementById("senhacadastro").value

        let contas = JSON.parse(localStorage.getItem("contas")) || [];

        let existe = contas.find(conta => conta.usuario === usuario);

        let mensagem = document.getElementById("mensagem");

        if (usuario === "" || senha === "") {
            mensagem.style.display = "block";
            mensagem.textContent = "Preencha todos os campos!";
            mensagem.className = "erro";
            setTimeout(() => {
                mensagem.style.display = "none";
            }, 3000);
            return;
        }
        if (existe) {
            mensagem.style.display = "block";
            mensagem.textContent = "Usuário Já Existe";
            mensagem.className = "erro";
            setTimeout(() => {
                mensagem.style.display = "none";
            }, 3000);
            return
        }
        contas.push({ usuario, senha });

        localStorage.setItem("contas", JSON.stringify(contas));

        mensagem.style.display = "block";
        mensagem.textContent = "Conta Criada Com Sucesso";
        mensagem.className = "sucesso";
        setTimeout(() => {
            mensagem.style.display = "none";
        }, 3000);
    });
}






















