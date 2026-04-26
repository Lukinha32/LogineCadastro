let senha = document.getElementById("senha");
let olho = document.getElementById("olho");

if (senha && olho) {
    olho.addEventListener("click", function () {
        if (senha.type === "password") {
            senha.type = "text";
            olho.textContent = "🙈";
        } else {
            senha.type = "password";
            olho.textContent = "👁️";
        }
    });
}

let senhacadastro = document.getElementById("senhacadastro");
let olhocadastro = document.getElementById("olhocadastro");

if (senhacadastro && olhocadastro) {
    olhocadastro.addEventListener("click", function () {
        if (senhacadastro.type === "password") {
            senhacadastro.type = "text";
            olhocadastro.textContent = "🙈";
        } else {
            senhacadastro.type = "password";
            olhocadastro.textContent = "👁️";
        }
    });
}













