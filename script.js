let chaveIA = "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"

async function botaopesquisar(){
    let cidade = document.querySelector(".input-cidade").value
    let caixa = document.querySelector(".caixa-media")
    let chaveAPI = "695ff74033b1700cc8f4c85a184f75f7"
    let endereco = `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${chaveAPI}&units=metric&lang=pt_br`
    let respostaServidor = await fetch(endereco)
    let dadosJson = await respostaServidor.json()
    caixa.innerHTML = `
        <h2 class="cidade">${dadosJson.name}</h2>
        <p class="tempo">${Math.floor(dadosJson.main.temp)} °C</p>
        <img class="icone" src="http://openweathermap.org/img/wn/${dadosJson.weather[0].icon}@2x.png">
        <p class="umidade">umidade: ${dadosJson.main.humidity} %</P>
        <button class="botao-IA">Sugestão de Roupa</button>
        <p class="resposta-IA"></p>
    `
    document.querySelector('.botao-IA').addEventListener('click', pedirsugestaoroupa)
}

function DetectaVoz(){
    let reconhecimento = new window.webkitSpeechRecognition()
    reconhecimento.lang = "pt-br"
    reconhecimento.start()
    reconhecimento.onresult = function(evento) {
        let textotranscrito = evento.results[0][0].transcript
        document.querySelector(".input-cidade").value = textotranscrito
        botaopesquisar()
    }
}

async function pedirsugestaoroupa(){
    let cidade = document.querySelector(".cidade").textContent
    let umidade = document.querySelector(".umidade").textContent
    let tempo = document.querySelector(".tempo").textContent
    let resposta = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + chaveIA
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-120b",
            messages: [{
                "role": "user",
                "content": `Estou aqui na(o)  ${cidade} com temperatura em ${tempo} e umidade em ${umidade} me dê sugestoes de roupas em resposta curta e objetiva`
            }]
        })
    })
    let dados = await resposta.json()
    document.querySelector('.resposta-IA').innerHTML = dados.choices[0].message.content
}

