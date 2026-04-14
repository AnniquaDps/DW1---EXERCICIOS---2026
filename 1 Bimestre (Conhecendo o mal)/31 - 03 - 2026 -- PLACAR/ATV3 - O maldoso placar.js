let pontosA = 0;
let pontosB = 0;

let setsA = 0;
let setsB = 0;

// Configuração do jogo
const LIMITE_PONTOS = 10;

function adicionarPonto(time) {
  if (time === 'A') {
    pontosA++;
    document.getElementById('pontosA').innerText = pontosA;

    if (pontosA >= LIMITE_PONTOS) {
      setsA++;
      pontosA = 0;
      pontosB = 0;
      atualizarTela();
    }

  } else {
    pontosB++;
    document.getElementById('pontosB').innerText = pontosB;

    if (pontosB >= LIMITE_PONTOS) {
      setsB++;
      pontosA = 0;
      pontosB = 0;
      atualizarTela();
    }
  }
}

function removerPonto(time) {
  if (time === 'A' && pontosA > 0) {
    pontosA--;
  } else if (time === 'B' && pontosB > 0) {
    pontosB--;
  }
  atualizarTela();
}

function atualizarTela() {
  document.getElementById('pontosA').innerText = pontosA;
  document.getElementById('pontosB').innerText = pontosB;
  document.getElementById('setsA').innerText = setsA;
  document.getElementById('setsB').innerText = setsB;
}

function resetarTudo() {
  pontosA = 0;
  pontosB = 0;
  setsA = 0;
  setsB = 0;

  document.getElementById('nomeA').value = "";
  document.getElementById('nomeB').value = "";

  atualizarTela();
}