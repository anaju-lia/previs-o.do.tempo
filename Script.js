let chave = "3f43dceb9fa063db5e4fb7c86a81d82b";

const clique = () => {
    let cidade = document.querySelector(".input-cidade").value

    !cidade ? alert("inserir o nome da Cidade") : buscarCidade(cidade);
}
//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}


const buscarCidade = async (cidade) => {
    let dados = await fetch(
        "https://api.openweathermap.org/data/2.5/weather?q=" +
        cidade+
        "&appid="+
        chave +
        "&lang=pt_br" + 
        "&units=metric")
        .then(res => res.json())

     console.log(dados);

    colocaNaTela(dados)
    }

const colocaNaTela = (dados) => { 
    document.querySelector(".nome-cidade").innerHTML = dados.name;
    document.querySelector(".nome-temp").innerHTML = dados.main.temp;
    document.querySelector(".nome-des").innerHTML = dados.weather[0].description;
    document.querySelector(".nome-umi").innerHTML = dados.main.humidity;
    document.querySelector("#icon").src = "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png"
}

