function calcular() {
    const km = parseFloat(document.getElementById("km").value);
    const receita = parseFloat(document.getElementById("receita").value);
    const corridas = parseInt(document.getElementById("corridas").value);
    const consumo = parseFloat(document.getElementById("consumo").value);
    const combustivel = parseFloat(document.getElementById("combustivel").value);
    const taxa = parseFloat(document.getElementById("taxa").value);

    if (!km || !receita || !corridas) {
        alert("Preencha todos os campos principais.");
        return;
    }

    const litros = km / consumo;
    const gastoCombustivel = litros * combustivel;
    const valorLiquido = receita - (receita * taxa / 100);
    const lucro = valorLiquido - gastoCombustivel;
    const lucroKm = lucro / km;
    const lucroCorrida = lucro / corridas;

    let status, classe;

    if (lucroKm >= 2) {
        status = "Dia bom";
        classe = "green";
    } else if (lucroKm >= 1.5) {
        status = "Dia aceitável";
        classe = "yellow";
    } else {
        status = "Lucro baixo / prejuízo";
        classe = "red";
    }

    const resultado = document.getElementById("resultado");
    resultado.className = "result " + classe;
    resultado.innerHTML = `
        <strong>Gasto com combustível:</strong> R$ ${gastoCombustivel.toFixed(2)}<br>
        <strong>Valor líquido:</strong> R$ ${valorLiquido.toFixed(2)}<br>
        <strong>Lucro total:</strong> R$ ${lucro.toFixed(2)}<br>
        <strong>Lucro por km:</strong> R$ ${lucroKm.toFixed(2)}<br>
        <strong>Lucro por corrida:</strong> R$ ${lucroCorrida.toFixed(2)}<br>
        <strong>Status:</strong> ${status}
    `;
}
