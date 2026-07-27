// 1. CONFIGURAÇÕES E ESTADO
const ESCOLAS = [
    "01 - ESCOLAS DO CAMPO", "02 - NOSSA SENHORA DAS GRAÇAS", "03 - TANCREDO NEVES",
    "04 - FLORIZA RIBEIRO", "05 - JOSÉ RODRIGUES", "06 - JUSCELINO KUBITSCHEK",
    "07 - JOAQUINA DIAMANTINA", "08 - SANTOS DUMONT", "09 - ESCOLAS UNIDAS", "10 - SÃO BENEDITO"
];

const CRITERIOS = [
    "GRITO DE GUERRA", "HOMENAGEM A CURIONÓPOLIS", "MÚSICA", "DANÇA", "DESFILE RECICLÁVEL"
];

let appState = {
    votos: JSON.parse(localStorage.getItem('semed_votos')) || [],
    revelado: JSON.parse(localStorage.getItem('semed_reveal')) || false,
    usuario: null,
    votosTemporarios: {} 
};

// 2. INICIALIZAÇÃO
document.addEventListener('DOMContentLoaded', () => {
    atualizarSelectEscolas();
    renderizarCriterios();
    renderDashboard();
});

function atualizarSelectEscolas() {
    const select = document.getElementById('select-escola');
    if (!select) return;
    const escolasVotadas = appState.votos.map(v => v.escola);
    const escolasRestantes = ESCOLAS.filter(e => !escolasVotadas.includes(e));
    select.innerHTML = ""; 
    escolasRestantes.forEach(e => {
        select.innerHTML += `<option value="${e}">${e}</option>`;
    });
}

function renderizarCriterios() {
    const container = document.getElementById('criteria-inputs');
    if (!container) return;
    let htmlFinal = "";
    CRITERIOS.forEach(crit => {
        let bolinhas = "";
        for (let i = 0; i <= 10; i++) {
            bolinhas += `<button type="button" class="btn-nota" onclick="selecionarNota(this, '${crit}', ${i})">${i}</button>`;
        }
        htmlFinal += `<div class="row-crit">
            <label>${crit}</label>
            <div class="notas-container">${bolinhas}</div>
        </div>`;
    });
    container.innerHTML = htmlFinal;
}

function selecionarNota(elemento, criterio, valor) {
    const parent = elemento.parentElement;
    parent.querySelectorAll('.btn-nota').forEach(btn => btn.classList.remove('active'));
    elemento.classList.add('active');
    appState.votosTemporarios[criterio] = valor;
}

function changeScreen(id) {
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    const target = document.getElementById(id);
    if(target) target.classList.remove('hidden');
    if(id === 'screen-dashboard') renderDashboard();
}

function handleLogin() {
    const user = document.getElementById('login-user').value;
    if(user.length > 2) {
        appState.usuario = user;
        document.getElementById('prof-name').innerText = user;
        document.getElementById('user-info').classList.remove('hidden');
        changeScreen('screen-vote');
    } else {
        alert("Digite seu nome completo.");
    }
}

function saveVote() {
    const escolaSelect = document.getElementById('select-escola');
    if(!escolaSelect.value) return;
    const escola = escolaSelect.value;
    if(Object.keys(appState.votosTemporarios).length < CRITERIOS.length) {
        alert("Por favor, atribua todas as notas!");
        return;
    }
    let soma = 0;
    for(let nota in appState.votosTemporarios) soma += appState.votosTemporarios[nota];
    let media = (soma / CRITERIOS.length).toFixed(2);
    appState.votos.push({ escola, media: parseFloat(media), professor: appState.usuario });
    localStorage.setItem('semed_votos', JSON.stringify(appState.votos));
    alert(`Voto da escola ${escola} registrado!`);
    appState.votosTemporarios = {};
    atualizarSelectEscolas();
    renderizarCriterios();
    renderDashboard();
}

// 3. ANIMAÇÃO DE RADAR (TELÃO VIVO)
let radarRadius = 0;
function initCanvasAnimation() {
    const canvas = document.getElementById('canvas-wait');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let particles = Array.from({ length: 50 }, () => ({
        x: Math.random() * canvas.width, y: Math.random() * canvas.height,
        v: 0.5 + Math.random(), r: 1 + Math.random() * 2
    }));
    function draw() {
        if (document.getElementById('screen-dashboard').classList.contains('hidden')) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        radarRadius += 3;
        if (radarRadius > canvas.width / 1.5) radarRadius = 0;
        ctx.beginPath();
        ctx.arc(canvas.width / 2, canvas.height / 2, radarRadius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 204, 0, ${1 - (radarRadius / (canvas.width / 1.5))})`;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 204, 0, 0.3)";
        particles.forEach(p => {
            p.y -= p.v;
            if (p.y < 0) p.y = canvas.height;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        });
        requestAnimationFrame(draw);
    }
    draw();
}



function renderDashboard() {
    const grid = document.getElementById('dashboard-grid'); // Onde fica o ranking
    const overlay = document.getElementById('waiting-overlay'); // Onde fica o radar/monitoramento
    const statusGrid = document.getElementById('status-escolas-grid');
    const bar = document.getElementById('bar-progress');

    // Inicia a animação do radar e partículas
    initCanvasAnimation();

    // 1. Atualiza os quadradinhos das escolas (01, 02, etc.)
    if (statusGrid) {
        statusGrid.innerHTML = ""; 
        const escolasVotadas = appState.votos.map(v => v.escola);

        ESCOLAS.forEach((escola, index) => {
            const jaVotou = escolasVotadas.includes(escola);
            const num = (index + 1).toString().padStart(2, '0');
            
            statusGrid.innerHTML += `
                <div class="school-dot ${jaVotou ? 'active' : ''}">
                    ${num}
                </div>`;
        });
    }

    // 2. Lógica de exibição: SÓ mostra o ranking se TODOS votaram E o admin liberou
    const total = ESCOLAS.length;
    const atuais = appState.votos.length;
    
    if (atuais < total || !appState.revelado) {
        // MANTÉM O TELÃO DE MONITORAMENTO ATIVO
        overlay.classList.remove('hidden');
        grid.classList.add('hidden');
        
        // Atualiza a barra de progresso amarela
        if(bar) bar.style.width = (atuais / total * 100) + "%";
    } else {
        // MOSTRA O RANKING FINAL (Só quando clicar em LIBERAR RESULTADO)
        overlay.classList.add('hidden');
        grid.classList.remove('hidden');
        exibirRankingFinal(grid);
    }
}




function exibirRankingFinal(container) {
    const ranking = [...appState.votos].sort((a, b) => b.media - a.media);
    container.innerHTML = `<h2 class="glow-text">🏆 RESULTADO FINAL</h2>`;
    ranking.forEach((voto, index) => {
        let medalha = index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `${index + 1}º`;
        container.innerHTML += `
            <div class="card-ranking" style="border-left: 8px solid ${index < 3 ? '#ffcc00' : '#003366'};">
                <div><strong>${medalha} - ${voto.escola}</strong><br><small>Jurado: ${voto.professor}</small></div>
                <div class="media-voto">${voto.media}</div>
            </div>`;
    });
}

function toggleReveal() {
    appState.revelado = !appState.revelado;
    localStorage.setItem('semed_reveal', JSON.stringify(appState.revelado));
    renderDashboard();
}

function resetVotos() {
    if(confirm("Limpar todos os dados?")) { localStorage.clear(); location.reload(); }
}

window.addEventListener('storage', (e) => {
    if (e.key === 'semed_votos' || e.key === 'semed_reveal') {
        appState.votos = JSON.parse(localStorage.getItem('semed_votos')) || [];
        appState.revelado = JSON.parse(localStorage.getItem('semed_reveal')) || false;
        renderDashboard();
    }
});


// Escuta mudanças no banco de dados (localStorage) em tempo real
window.addEventListener('storage', (e) => {
    if (e.key === 'semed_votos' || e.key === 'semed_reveal') {
        // Atualiza o estado local com os novos dados que chegaram
        appState.votos = JSON.parse(localStorage.getItem('semed_votos')) || [];
        appState.revelado = JSON.parse(localStorage.getItem('semed_reveal')) || false;
        
        // Renderiza o telão com a nova escola "acesa"
        renderDashboard();
    }
});