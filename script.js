let alimentos = 0;
let alimentosPorSegundo = 0;

let agua = 100;
let natureza = 100;
let sustentabilidade = 100;

let custoPlantacao = 20;
let custoIrrigacao = 60;
let custoDrone = 150;
let custoSolar = 120;
let custoFertilizante = 300;

const fazendaBtn = document.getElementById("fazendaBtn");

fazendaBtn.addEventListener("click", clicarFazenda);

function clicarFazenda(){

  alimentos++;

  animarClique();

  atualizarTela();

}

function animarClique(){

  fazendaBtn.style.transform = "scale(0.92)";

  setTimeout(() => {

    fazendaBtn.style.transform = "scale(1)";

  },100);

}

function atualizarTela(){

  document.getElementById("alimentosTexto").innerText =
    Math.floor(alimentos) + " alimentos";

  document.getElementById("porSegundoTexto").innerText =
    alimentosPorSegundo + " por segundo";

  document.getElementById("aguaTexto").innerText =
    Math.floor(agua) + "%";

  document.getElementById("naturezaTexto").innerText =
    Math.floor(natureza) + "%";

  sustentabilidade = Math.floor((agua + natureza) / 2);

  document.getElementById("sustentabilidadeTexto").innerText =
    sustentabilidade + "%";

  document.getElementById("custoPlantacao").innerText =
    custoPlantacao;

  document.getElementById("custoIrrigacao").innerText =
    custoIrrigacao;

  document.getElementById("custoDrone").innerText =
    custoDrone;

  document.getElementById("custoSolar").innerText =
    custoSolar;

  document.getElementById("custoFertilizante").innerText =
    custoFertilizante;

  mudarVisual();

  salvar();

}

function comprarPlantacao(){

  if(alimentos >= custoPlantacao){

    alimentos -= custoPlantacao;

    alimentosPorSegundo += 1;

    custoPlantacao = Math.floor(custoPlantacao * 1.4);

    evento("🌾 Nova plantação automática construída!");

    atualizarTela();

  }

}

function comprarIrrigacao(){

  if(alimentos >= custoIrrigacao){

    alimentos -= custoIrrigacao;

    alimentosPorSegundo += 3;

    agua -= 5;

    custoIrrigacao = Math.floor(custoIrrigacao * 1.5);

    evento("💧 Irrigação sustentável instalada!");

    atualizarTela();

  }

}

function comprarDrone(){

  if(alimentos >= custoDrone){

    alimentos -= custoDrone;

    alimentosPorSegundo += 8;

    custoDrone = Math.floor(custoDrone * 1.7);

    evento("🚁 Drone agrícola trabalhando!");

    atualizarTela();

  }

}

function comprarEnergiaSolar(){

  if(alimentos >= custoSolar){

    alimentos -= custoSolar;

    natureza += 10;

    agua += 5;

    custoSolar = Math.floor(custoSolar * 1.8);

    evento("☀️ Energia solar instalada!");

    atualizarTela();

  }

}

function comprarFertilizante(){

  if(alimentos >= custoFertilizante){

    alimentos -= custoFertilizante;

    alimentosPorSegundo += 15;

    natureza -= 20;

    agua -= 10;

    custoFertilizante = Math.floor(custoFertilizante * 2);

    evento("🧪 Fertilizante aumentou produção mas poluiu!");

    atualizarTela();

  }

}

function evento(texto){

  document.getElementById("eventoTexto").innerText = texto;

}

function mudarVisual(){

  const panel = document.querySelector(".left-panel");

  if(sustentabilidade < 30){

    panel.style.background =
      "linear-gradient(#7a4d2a,#4b2e18)";

  }

  else if(sustentabilidade < 60){

    panel.style.background =
      "linear-gradient(#7b9441,#51662c)";

  }

  else{

    panel.style.background =
      "linear-gradient(#5fa85f,#2f5e2f)";

  }

}

function verificarColapso(){

  if(agua <= 0 || natureza <= 0){

    alert("💀 Sua fazenda destruiu o ecossistema!");

    resetarJogo();

  }

}

function resetarJogo(){

  alimentos = 0;
  alimentosPorSegundo = 0;

  agua = 100;
  natureza = 100;
  sustentabilidade = 100;

  custoPlantacao = 20;
  custoIrrigacao = 60;
  custoDrone = 150;
  custoSolar = 120;
  custoFertilizante = 300;

  atualizarTela();

}

function salvar(){

  localStorage.setItem("alimentos", alimentos);
  localStorage.setItem("alimentosPorSegundo", alimentosPorSegundo);

  localStorage.setItem("agua", agua);
  localStorage.setItem("natureza", natureza);

  localStorage.setItem("custoPlantacao", custoPlantacao);
  localStorage.setItem("custoIrrigacao", custoIrrigacao);
  localStorage.setItem("custoDrone", custoDrone);
  localStorage.setItem("custoSolar", custoSolar);
  localStorage.setItem("custoFertilizante", custoFertilizante);

}

function carregar(){

  if(localStorage.getItem("alimentos")){

    alimentos =
      Number(localStorage.getItem("alimentos"));

    alimentosPorSegundo =
      Number(localStorage.getItem("alimentosPorSegundo"));

    agua =
      Number(localStorage.getItem("agua"));

    natureza =
      Number(localStorage.getItem("natureza"));

    custoPlantacao =
      Number(localStorage.getItem("custoPlantacao"));

    custoIrrigacao =
      Number(localStorage.getItem("custoIrrigacao"));

    custoDrone =
      Number(localStorage.getItem("custoDrone"));

    custoSolar =
      Number(localStorage.getItem("custoSolar"));

    custoFertilizante =
      Number(localStorage.getItem("custoFertilizante"));

  }

}

setInterval(() => {

  alimentos += alimentosPorSegundo / 10;

  atualizarTela();

  verificarColapso();

},100);

setInterval(() => {

  agua -= alimentosPorSegundo * 0.02;

  natureza -= alimentosPorSegundo * 0.01;

  agua = Math.max(0, agua);

  natureza = Math.max(0, natureza);

},1000);

carregar();

atualizarTela();