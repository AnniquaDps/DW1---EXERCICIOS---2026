
function exibirAviso(mensagem) {
    const containerAviso = document.getElementById("container-aviso");
    const mensagemAviso = document.getElementById("mensagem-aviso");

    if (mensagem) {
        mensagemAviso.innerText = mensagem;
        containerAviso.removeAttribute("hidden");
    } else {
        containerAviso.setAttribute("hidden", "true");
    }
}
// setAttribute - adiciona ou modifica atributos HTML de um elemento via JavaScript


function calcularTarifa() {
    const tarifaPrimeiraHora = 5.0;
    const tarifaHoraAdicional = 2.5;
    const tarifaDiaria = 60.0;
    const adicionalCarroGrande = 1.25; // 25% de acréscimo
    const descontoClienteFrequente = 0.95; // desconto de 5%

    const checkinInput = document.getElementById("checkin").value;
    const checkoutInput = document.getElementById("checkout").value;
    const carroGrande = document.getElementById("comprimento").checked;
    const clienteFrequente = document.getElementById("frequente").checked;

    if (!checkinInput || !checkoutInput) {
        exibirAviso("Por favor, preencha a data e hora de entrada e saída.");
        document.getElementById("resultado").innerText = "O valor total será exibido aqui.";
        return;
    }

    const entrada = new Date(checkinInput);
    const saida = new Date(checkoutInput);

    // getTime - transforma o tempo em milissegundos
    if (isNaN(entrada.getTime()) || isNaN(saida.getTime())) {
        exibirAviso("Por favor, informe datas válidas.");
        document.getElementById("resultado").innerText = "O valor total será exibido aqui.";
        return;
    }

    if (saida <= entrada) {
        exibirAviso("A data/hora de saída deve ser maior que a data/hora de entrada.");
        document.getElementById("resultado").innerText = "O valor total será exibido aqui.";
        return;
    }

    // Limpa os avisos se estiver tudo certo
    exibirAviso("");

    // Cálculo da diferença de tempo em horas
    const diferencaMs = saida - entrada;
    const horas = diferencaMs / (1000 * 60 * 60);

    // Cálculo do valor base
    let valorBase = 0;
    let diasCompletos = Math.floor(horas / 24);

    if (diasCompletos > 0) {
        let horasExcedentes = horas % 24;
        valorBase = (diasCompletos * tarifaDiaria) + (horasExcedentes * tarifaHoraAdicional);
    } else {
        if (horas <= 1) {
            valorBase = tarifaPrimeiraHora;
        } else {
            let horasAdicionais = horas - 1;
            valorBase = tarifaPrimeiraHora + (horasAdicionais * tarifaHoraAdicional);
        }
    }

    // 6. Aplicação dos modificadores
    let valorFinal = valorBase;

    if (carroGrande) {
        valorFinal *= adicionalCarroGrande;
    }

    if (clienteFrequente) {
        valorFinal *= descontoClienteFrequente;
    }

    // 7. Exibição do resultado
    document.getElementById("resultado").innerText =
        "Tempo total: " + horas.toFixed(2).replace(".", ",") +
        " hora(s) | Valor total: R$ " + valorFinal.toFixed(2).replace(".", ",");
}