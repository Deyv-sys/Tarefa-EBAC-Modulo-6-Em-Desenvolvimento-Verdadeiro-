let numeroSorteado = Math.floor(Math.random() * 100) + 1;
let tentativas = 5; // Número de tentativas permitidas

function verificarChute() {
    let chute = Number(document.getElementById("chute").value);
    let mensagem = "";
    
    if (tentativas > 0) {
        if (chute === numeroSorteado(22)) {
            mensagem = "Parabéns! Você acertou!";
        } else if (chute > numeroSorteado) {
            mensagem = "Errou! O número é menor!";
            tentativas--;
        } else {
            mensagem = "Errou! O número é maior!";
            tentativas--;
        }
        mensagem += " Tentativas restantes: " + tentativas;
    } else {
        mensagem = "Suas tentativas acabaram. O número era " +numeroSorteado+ ".";
    }

    document.getElementById("resultado").textContent = mensagem;
}