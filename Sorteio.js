const btnSortear = document.getElementById('btnSortear');
const campoQuantos = document.getElementById('quantos');
const resultado = document.getElementById('resultado');

btnSortear.addEventListener('click', function() {
    const maximo = Number.parseInt(campoQuantos.value, 10);

    if (!Number.isInteger(maximo) || maximo < 2) {
        resultado.textContent = '⚠️ Digite um número válido (maior que 1)!';
        resultado.classList.remove('sorteado');
        return;
    }

    resultado.textContent = 'Sorteando... 🎲';
    resultado.classList.remove('sorteado');

    setTimeout(function() {
        const numeroSorteado = Math.floor(Math.random() * maximo) + 1;
        resultado.textContent = `🎉 O número sorteado é: ${numeroSorteado}!`;
        resultado.classList.add('sorteado');
    }, 800);
});