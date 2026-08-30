document.querySelector('#pesquisa').addEventListener('submit', async (event) => {
    event.preventDefault()

    const nomeCidade = document.querySelector('#nome_cidade').value;

    if (!nomeCidade) {
        document.querySelector('#clima').classList.remove('ativado');
        alertaAtivado("Você precisa digitar o nome de uma cidade !");
        return;
    }

    const apiKey = 'b27241df67bd74e29c4494ef85645ec2';
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(nomeCidade)}&appid=${apiKey}&units=metric&lang=pt_br`;
    const resultados = await fetch(apiUrl);
    const json = await resultados.json();
    console.log(json)

    if (json.cod === 200) {
        mostrarInfos({
            cidade: json.name,
            pais: json.sys.country,
            temp: json.main.temp,
            tempMax: json.main.temp_max,
            tempMin: json.main.temp_min,
            descricao: json.weather[0].description,
            tempIcon: json.weather[0].icon,
            velocidadeVento: json.wind.speed,
            humidade: json.main.humidity
        });


    } else {
        document.querySelector('#clima').classList.remove('ativado');
        alertaAtivado(`
            Não foi possivel localizar...
            <img src="src/images/imagem_404.svg" />
            `);

    };


    function mostrarInfos(json) {
        alertaAtivado('');
        document.querySelector('#clima').classList.add('ativado');
        document.querySelector('#titulo').innerHTML = `${json.cidade} - ${json.pais}`;
        document.querySelector('#valorTemperatura').innerHTML = `${json.temp.toFixed(1).toString().replace('.', ',')} <sup>Cº</sup>`;
        document.querySelector('#descTemperatura').innerHTML = `${json.descricao}`;
        document.querySelector('#temperatura_imagem').setAttribute('src', `https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`);
        document.querySelector('#temperatura_max').innerHTML = `${json.tempMax.toFixed(1).toString().replace('.', ',')} <sup>Cº</sup>`;
        document.querySelector('#temperatura_min').innerHTML = `${json.tempMin.toFixed(1).toString().replace('.', ',')} <sup>Cº</sup>`;
        document.querySelector('#humidade').innerHTML = `${json.humidade}%`;
        document.querySelector('#vento').innerHTML = `${json.velocidadeVento.toFixed(1)}km/h`;



    }

    function alertaAtivado(mnsg) {
        document.querySelector('#alerta').innerHTML = mnsg;
    }

});