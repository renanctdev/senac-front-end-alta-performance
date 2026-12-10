

function boasVindas() {
    alert("Você está a um passo de encontrar seu próximo carro. Faça sua simulação.")
}

function maisInformacoes() {
    let descricaoTecnica = document.getElementById("dsOnix2026")

    descricaoTecnica.textContent =
        "Detalhes técnicos: motor 1.5 Turbo de 173 cv, câmbio automático CVT, " +
        "58.400 km rodados, consumo médio de 11,8 km/l na cidade e 14,4 km/l na estrada. " +
        "O veículo inclui teto solar, bancos em couro, câmera de ré, central multimídia, " +
        "seis airbags e garantia de 90 dias para motor e câmbio.";

}

function respostaInterrese() {
    let nomeCar = document.getElementById("nome").value
    let telefone = document.getElementById("telefoneUser").value
    let carInteresse = document.getElementById("carroInteresse").value
    if (nomeCar.trim() === "" || telefone.trim() === "" || carInteresse.trim() === "") {
        alert("Tu esqueceu de preencher algo.");
        return;
    }

    alert("Ola " + nomeCar + ", em breve entraremos em contato para conversarmos sobre o carro " + carInteresse + ", pelo numero de telefone: " + telefone + ". Ate mais!");
}

function formatarReais(valor) {
    return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function resultFinanciamento() {
    let valorCarro = Number(document.getElementById("valorCarro").value)
    let entrada = Number(document.getElementById("entrada").value)
    let parcelas = Number(document.getElementById("parcelas").value)
    let resposta = document.getElementById("respostaContato")

    if (!valorCarro || !parcelas || valorCarro <= 0 || parcelas <= 0 || entrada < 0 || entrada >= valorCarro) {
        resposta.textContent = "Preencha o valor do carro, a entrada e as parcelas com números válidos.";
        return;
    }

    if (entrada >= 0.2 * valorCarro){
        resposta.textContent = "Você se qualifica para condições especiais. Seu financiamento: Entrada de " + formatarReais(entrada) + ", " + parcelas + " parcelas de " + formatarReais(Math.max(valorCarro - entrada - 1000, 0) / parcelas) + ".";
    }
    else {
        resposta.textContent = "Você não se qualifica para condições especiais, aumente a entrada. Seu financiamento: Entrada de " + formatarReais(entrada) + ", " + parcelas + " parcelas de " + formatarReais((valorCarro - entrada) / parcelas) + ".";
    }
}

function trocaDeModo() {
  document.body.classList.toggle("modoEscuro");
  let botao = document.getElementById("botaoModo");
  if (document.body.classList.contains("modoEscuro")) {
    botao.textContent = "Modo Claro";
  } else {
    botao.textContent = "Modo Escuro";
  }
}
