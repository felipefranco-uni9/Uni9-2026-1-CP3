const formulario = document.getElementById('meuFormulario');
const mensagemErro = document.getElementById('erro');

formulario.addEventListener('submit', function(event) {
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const idade = document.getElementById('idade').value;

    mensagemErro.textContent = "";
    let erroDetectado = "";

    if (nome.trim() === "") {
        erroDetectado = "O nome não pode estar vazio.";
    } else if (!email.includes("@")) {
        erroDetectado = "O email deve conter '@'.";
    } else if (idade <= 0 || idade === "") {
        erroDetectado = "A idade deve ser maior que 0.";
    }

    if (erroDetectado !== "") {
        event.preventDefault(); 
        mensagemErro.textContent = erroDetectado; 
    } else {
        event.preventDefault(); 
        alert("Formulário validado e enviado com sucesso!");
    }
});
