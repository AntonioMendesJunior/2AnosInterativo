// ==========================================
// 1. CONFIGURE AQUI A DATA DO INÍCIO DO NAMORO
// Formato: (Ano, Mês - 1, Dia) -> Ex: Dezembro é 11
// ==========================================
const dataInicio = new Date(2024, 11, 6);

// ==========================================
// 2. CONFIGURE AQUI OS MOTIVOS DO FRASCO (TELA 3)
// ==========================================
const motivos = [
    "Amo o teu sorriso.",
    "Amo a tua sensibilidade.",
    "As nossas conversas longas.",
    "Cada pequeno detalhe nosso.",
    "Porque mesmo nos momentos difíceis, continuas sendo especial para mim."
];

// Controle de estado do jogo
let cartasDescobertas = [false, false, false, false];
let indiceMotivo = 0;

// Navegação entre telas
let musicaTocando = false;

function irParaTela(numero) {
    document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
    document.getElementById(`tela-${numero}`).classList.add('ativa');

    // Inicia a música suavemente quando ela clica para abrir a história
    if (numero >= 1 && !musicaTocando) {
        const audio = document.getElementById('musica-fundo');
        const btnMusica = document.getElementById('btn-musica');
        if (audio) {
            audio.volume = 0.35; // Volume suave (35%) para não estourar o som
            audio.play().then(() => {
                musicaTocando = true;
                if (btnMusica) btnMusica.classList.remove('oculto');
            }).catch(() => {
                // Caso o navegador bloqueie ou o arquivo ainda não exista na pasta
                if (btnMusica) btnMusica.classList.remove('oculto');
            });
        }
    }

    const barraTopo = document.getElementById('barra-topo');
    if (numero > 0) {
        barraTopo.style.display = 'block';
        document.getElementById('nivel-texto').innerText = `Capítulo ${numero} de 4`;
        document.getElementById('progresso-fill').style.width = `${numero * 25}%`;
    }
    soltarParticulas(6);
}

function alternarMusica() {
    const audio = document.getElementById('musica-fundo');
    const btn = document.getElementById('btn-musica');
    if (!audio) return;

    if (audio.paused) {
        audio.volume = 0.35;
        audio.play();
        btn.innerText = '🔊 Música ligada';
    } else {
        audio.pause();
        btn.innerText = '🔇 Música pausada';
    }

}

// Capítulo 1: Revelar o tempo juntos
function revelarTempo() {
    document.getElementById('btn-coracao').style.display = 'none';
    const resultado = document.getElementById('resultado-tempo');
    resultado.classList.remove('oculto');

    const agora = new Date();
    const diff = agora - dataInicio;

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diff / 1000 / 60) % 60);

    document.getElementById('contador-valores').innerHTML = `
        <div class="box-tempo"><strong>${dias}</strong><small>Dias</small></div>
        <div class="box-tempo"><strong>${horas}</strong><small>Horas</small></div>
        <div class="box-tempo"><strong>${minutos}</strong><small>Minutos</small></div>
    `;
    soltarParticulas(12);
}

// Capítulo 2: Virar cartas de memória
function virarCarta(elemento, index) {
    if (!elemento.classList.contains('virada')) {
        elemento.classList.add('virada');
        cartasDescobertas[index] = true;
        soltarParticulas(5);

        const totalAbertas = cartasDescobertas.filter(Boolean).length;
        document.getElementById('contador-cartas').innerText = totalAbertas;

        if (totalAbertas === 4) {
            document.getElementById('btn-ir-tela-3').classList.remove('oculto');
        }
    }
}

// Capítulo 3: Puxar bilhetes do frasco
function puxarBilhete() {
    const display = document.getElementById('texto-bilhete');
    display.style.opacity = 0;

    setTimeout(() => {
        display.innerText = `"${motivos[indiceMotivo]}"`;
        display.style.opacity = 1;
        indiceMotivo = (indiceMotivo + 1) % motivos.length;
        soltarParticulas(4);

        // Libera o botão para a carta final após ler pelo menos 2 bilhetes
        document.getElementById('btn-ir-tela-4').classList.remove('oculto');
    }, 200);
}

// Capítulo 4: Abrir o envelope final
function abrirEnvelope() {
    const envelope = document.getElementById('envelope');
    if (!envelope.classList.contains('aberto')) {
        envelope.classList.add('aberto');
        soltarParticulas(18);

        setTimeout(() => {
            envelope.style.display = 'none';
            document.getElementById('instrucao-envelope').style.display = 'none';
            document.getElementById('carta-final-texto').classList.remove('oculto');
        }, 700);
    }
}

// Botão final de abraço virtual
function chuvaDeCoracoes() {
    document.getElementById('msg-abraco').classList.remove('oculto');
    soltarParticulas(30);
}

// Gerador de corações e pétalas flutuando
function soltarParticulas(quantidade) {
    const container = document.getElementById('particulas-container');
    const simbolos = ['❤️', '🌸', '✨', '🤍', '🌷'];

    for (let i = 0; i < quantidade; i++) {
        const span = document.createElement('span');
        span.classList.add('particula');
        span.innerText = simbolos[Math.floor(Math.random() * simbolos.length)];
        span.style.left = Math.random() * 100 + 'vw';
        span.style.animationDuration = (Math.random() * 3 + 3) + 's';
        span.style.fontSize = (Math.random() * 14 + 14) + 'px';
        container.appendChild(span);

        setTimeout(() => span.remove(), 6000);
    }
}

// Mantém algumas partículas suaves passando ao fundo continuamente
setInterval(() => soltarParticulas(1), 1500);