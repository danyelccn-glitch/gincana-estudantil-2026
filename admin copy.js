import { db, auth } from "./firebase-config.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// 1. CONFIGURAÇÕES GLOBAIS
const ESCOLAS = [
    "01 - ESCOLAS DO CAMPO", "02 - NOSSA SENHORA DAS GRAÇAS", "03 - TANCREDO NEVES",
    "04 - FLORIZA RIBEIRO", "05 - JOSÉ RODRIGUES", "06 - JUSCELINO KUBITSCHEK",
    "07 - JOAQUINA DIAMANTINA", "08 - SANTOS DUMONT", "09 - ESCOLAS UNIDAS", "10 - SÃO BENEDITO"
];

// 2. FUNÇÃO DE CADASTRO
async function registrarJurado() {
    // Seleciona os inputs pelos tipos para evitar erro de ID
    const nomeInput = document.querySelector('input[type="text"]');
    const emailInput = document.querySelector('input[type="email"]');
    const senhaInput = document.querySelector('input[type="password"]');

    if (!nomeInput?.value || !emailInput?.value || !senhaInput?.value) {
        alert("Preencha todos os campos corretamente!");
        return;
    }

    try {
        console.log("Tentando cadastrar no Firebase...");
        const userCredential = await createUserWithEmailAndPassword(auth, emailInput.value, senhaInput.value);
        const user = userCredential.user;

        await setDoc(doc(db, "jurados", user.uid), {
            nome: nomeInput.value,
            email: emailInput.value,
            status: "Pendente",
            dataCadastro: new Date().toISOString()
        });

        alert("Jurado cadastrado com sucesso!");
        location.reload();
    } catch (error) {
        console.error("Erro no cadastro:", error);
        alert("Erro: " + error.message);
    }
}

// 3. INICIALIZAÇÃO SEGURA (Resolve o erro de 'null')
const iniciarScript = () => {
    const btn = document.getElementById('btn-cadastrar-jurado');
    
    if (btn) {
        console.log("Botão de cadastro encontrado e ativado!");
        btn.addEventListener('click', registrarJurado);
    } else {
        // Se o botão não carregar na hora, tenta de novo em 500ms
        setTimeout(iniciarScript, 500);
    }
};

// Dispara a verificação
iniciarScript();

// Garante que as variáveis globais não quebrem o dashboard
window.ESCOLAS = ESCOLAS;