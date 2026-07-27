const ESCOLAS = [
    "01 - ESCOLAS DO CAMPO", "02 - NOSSA SENHORA DAS GRAÇAS", "03 - TANCREDO NEVES",
    "04 - FLORIZA RIBEIRO", "05 - JOSÉ RODRIGUES", "06 - JUSCELINO KUBITSCHEK",
    "07 - JOAQUINA DIAMANTINA", "08 - SANTOS DUMONT", "09 - ESCOLAS UNIDAS", "10 - SÃO BENEDITO"
];

let rankingAberto = false;

function renderizar() {
    const grid = document.getElementById('display-escolas');
    const votos = JSON.parse(localStorage.getItem('gincana_votos')) || [];
    grid.innerHTML = "";

    let dados = ESCOLAS.map(nome => {
        let vts = votos.filter(v => v.escola === nome);
        let media = vts.length ? (vts.reduce((a, b) => a + parseFloat(b.media), 0) / vts.length).toFixed(2) : 0;
        return { nome, media };
    });

    if (rankingAberto) {
        dados.sort((a, b) => b.media - a.media);
        document.getElementById('status-tag').innerText = "RESULTADO FINAL";
        document.getElementById('status-tag').style.background = "#f9d423";
    }

    dados.forEach((e, i) => {
        const isCampea = rankingAberto && i === 0 && e.media > 0;
        grid.innerHTML += `
            <div class="card-escola ${isCampea ? 'campea' : ''}">
                <p style="opacity:0.7">${e.nome.split(' - ')[0]}</p>
                <h3 style="height:60px">${e.nome.split(' - ')[1]}</h3>
                ${rankingAberto 
                    ? `<div class="nota-box">${e.media}</div><p>${i+1}º LUGAR</p>` 
                    : `<div class="pulse"></div><p>APURANDO...</p>`}
                ${isCampea ? '<div style="font-size:2rem">🏆 CAMPEÃ</div>' : ''}
            </div>
        `;
    });
}

// O Botão Mágico (Admin aciona no final)
function revelarVencedor() {
    if(confirm("Deseja revelar o resultado final no telão agora?")) {
        rankingAberto = true;
        renderizar();
    }
}

// Atualiza a cada 3 segundos caso novos jurados votem
setInterval(() => { if(!rankingAberto) renderizar(); }, 3000);
window.onload = renderizar;


// No Dashboard (Telão)
const btnLiberar = document.querySelector('.btn-liberar');

btnLiberar.addEventListener('click', async () => {
    // 1. Conta quantos jurados existem
    const juradosSnap = await getDocs(collection(db, "jurados"));
    const totalJurados = juradosSnap.size;

    // 2. Conta quantos votos já entraram
    const votosSnap = await getDocs(collection(db, "votos"));
    const totalVotos = votosSnap.size;

    if (totalVotos < totalJurados) {
        alert(`Aguarde! Faltam ${totalJurados - totalVotos} jurados votarem.`);
        return;
    }

    // 3. Se todos votaram, faz o ranking por pontos
    const ranking = calcularRanking(votosSnap.docs.map(d => d.data()));
    exibirNoPainel(ranking);
});

function calcularRanking(votos) {
    // Soma os pontos e ordena do maior para o menor
    return votos.sort((a, b) => b.pontos - a.pontos);
}