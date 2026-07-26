🏆 Sistema de Apuração e Votação — Gincana Estudantil 2026
SEMED - Curionópolis • 38º Aniversário

Sistema Web em tempo real desenvolvido para gerenciar a apuração de notas e votos dos jurados/professores na Gincana Estudantil, contando com exibição em Telão, controle de acesso e regras de segurança para liberação do resultado final.

📌 Funcionalidades Principais
🔒 Autenticação de Jurados (Professores): Sistema de login individual seguro para cada professor cadastrado no banco de dados.

📝 Ficha de Avaliação Digital: Formulário dinâmico para lançamento de notas (0 a 10) nas categorias: Grito de Guerra, Homenagem a Curionópolis, Música, Dança e Desfile Reciclável.

🏫 Gestão das 10 Escolas Participantes: Lançamento sequencial e individualizado para todas as 10 instituições de ensino.

📺 Modo Telão (Projeção em Tempo Real): Interface dedicada para exibição ao público com acompanhamento visual interativo (cards de 01 a 10) conforme os votos são registrados no banco.

📊 Resultados Parciais vs. Resultado Final:

Resultado Parcial: Acesso restrito permitido para acompanhamento do andamento durante as votações.

Resultado Final (Bloqueio de Segurança): O resultado final só é desbloqueado e publicado após todas as 10 escolas receberem os votos de todos os professores cadastrados.

🔄 Reset Geral do Sistema: Botão de controle administrativo para apagar registros e reiniciar o ciclo de votações para uma nova etapa ou prova.

🏫 Escolas Cadastradas
01 - Escolas do Campo

02 - Nossa Senhora das Graças

03 - Tancredo Neves

04 - Floriza Ribeiro

05 - José Rodrigues

06 - Juscelino Kubitschek

07 - Joaquina Diamantina

08 - Santos Dumont

09 - Escolas Unidas

10 - São Benedito

⚙️ Regra de Negócio & Liberação do Resultado
Computação dos Votos: À medida que cada jurado seleciona uma escola e clica em ENVIAR NOTAS, o indicador visual correspondente no Telão (01 a 10) é atualizado/iluminado.

Trava de Segurança: O botão LIBERAR RESULTADO permanece inativo. A função valida se o total de votos recebidos é exatamente igual ao número de professores multiplicado pelo número de escolas.

Exibição Final: Somente quando a condição for satisfeita, a tela com a classificação final do 1º ao 3º lugar é liberada para transmissão no Telão.

🖥️ Telas do Sistema
Acesso Jurado: Formulário de login simples e rápido para acesso dos professores.

Ficha de Avaliação: Seletor de escola + botoeiras de notas de 0 a 10 por quesito.

Sistema de Apuração (Telão): Dashboard escuro de alto contraste monitorando a entrada de dados em tempo real.

Confirmação e Status: Modal de alerta instantâneo notificando a gravação do voto no Firebase.

🛠️ Tecnologias Utilizadas
Front-end: HTML5, CSS3, JavaScript (ES6 Modules)

Back-end & Database: Firebase (Authentication e Cloud Firestore v10)

Hosting: Vercel / Firebase Hosting

👤 Créditos & Realização
Desenvolvimento: Mariana Chamon

Apoio: Prefeitura Municipal de Curionópolis • SEMED (Secretaria Municipal de Educação)

Evento: 38º Aniversário de Curionópolis - Gincana Estudantil 2026
