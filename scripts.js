const key = "cfa45636de9ccddd3ac3e8d5e6fb684e";

function colocarDadosNaTela(dados) {
    const video = document.getElementById("video-background");
    const source = document.getElementById("video-source");
    const elementoTextoClima = document.querySelector(".text-prevision");
    const elementoIcone = document.querySelector(".img-prevision");

    document.querySelector(".title-city").innerHTML = "Tempo em " + dados.name;
    document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "°C";
    document.querySelector(".umidade").innerHTML = "Umidade: " + dados.main.humidity + "%";

    const temperatura = dados.main.temp;
    const climaPrincipal = dados.weather[0].main;

    if (temperatura <= 0) { 
       
        elementoTextoClima.innerHTML = "Neve";
        elementoIcone.src = "https://openweathermap.org/img/wn/13d.png";
    } else if (climaPrincipal === "Clear") {
        
        elementoTextoClima.innerHTML = "Céu Limpo";
        elementoIcone.src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`;
    } else if (climaPrincipal === "Rain" || climaPrincipal === "Drizzle") {
        
        elementoTextoClima.innerHTML = "Chuva";
        elementoIcone.src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`;
    } else {
        
        elementoTextoClima.innerHTML = "Nublado";
        elementoIcone.src = `https://openweathermap.org/img/wn/${dados.weather[0].icon}.png`;
    }

    video.load();
    video.play();
}

async function buscarCidade(cidade) {
    const dados = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&lang=pt_br&units=metric`)
        .then(resposta => resposta.json());
    colocarDadosNaTela(dados);
}

function cliqueiNoBotao() {
    const cidade = document.querySelector(".input-cidade").value;
    buscarCidade(cidade);
}