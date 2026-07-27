import { db, auth } from "./firebase-config.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// Lista de Escolas preservada
const ESCOLAS = [
    "01 - ESCOLAS DO CAMPO", "02 - NOSSA SENHORA DAS GRAÇAS", "03 - TANCREDO NEVES",
    "04 - FLORIZA RIBEIRO", "05 - JOSÉ RODRIGUES", "06 - JUSCELINO KUBITSCHEK",
    "07 - JOAQUINA DIAMANTINA", "08 - SANTOS DUMONT", "09 - ESCOLAS UNIDAS", "10 - SÃO BENEDITO"
];
window.ESCOLAS = ESCOLAS;

async function realizarLogin() {
    const email = document.getElementById('login-user').value.trim();
    const senha = document.getElementById('login-pass').value.trim();

    try {
        // A TRAVA: O código para aqui e pergunta ao Firebase
        const userCredential = await signInWithEmailAndPassword(auth, email, senha);
        const user = userCredential.user;

        // Busca o nome para o sistema
        const docSnap = await getDoc(doc(db, "jurados", user.uid));
        
        if (docSnap.exists()) {
            localStorage.setItem("juradoNome", docSnap.data().nome);
            localStorage.setItem("logado", "true");
            
            alert("Acesso Autorizado!");
            window.location.href = "painel_votos.html"; 
        }
    } catch (error) {
        alert("❌ ACESSO NEGADO: Usuário não cadastrado ou senha errada!");
        console.error("Erro:", error.code);
    }
}

// Ativa o botão apenas via ID para evitar burlar o login
document.getElementById('btn-entrar').addEventListener('click', (e) => {
    e.preventDefault();
    realizarLogin();
});