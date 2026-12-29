// =============================================================
// INTERNET SEM CILADAS — JAVASCRIPT PRINCIPAL
// Aqui organizo as funções e interações do meu minicurso.
// =============================================================

// Espero o HTML carregar antes de executar as funções.
document.addEventListener("DOMContentLoaded", function () {

    // =====================================================
    // 1. MENU RESPONSIVO
    // =====================================================

    // Localizo o botão e o menu de navegação.
    const botaoMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");

    // Verifico se os dois elementos existem.
    if (botaoMenu && menu) {

        // Abro ou fecho o menu quando clico no botão.
        botaoMenu.addEventListener("click", function () {
            const menuEstaAberto = menu.classList.toggle("ativo");

            // Atualizo o estado do botão.
            botaoMenu.setAttribute("aria-expanded", String(menuEstaAberto));
        });

        // Fecho o menu quando seleciono uma opção.
        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                menu.classList.remove("ativo");
                botaoMenu.setAttribute("aria-expanded", "false");
            });
        });
    }


    // =====================================================
    // 2. DESAFIOS INTERATIVOS
    // =====================================================

    // Localizo os desafios e o espaço do placar.
    const desafios = document.querySelectorAll(".desafio-card");
    const placarDesafios = document.querySelector("#placarDesafios");

    // Contabilizo os acertos e as respostas.
    let acertosDesafios = 0;
    let desafiosRespondidos = 0;

    // Configuro cada desafio.
    desafios.forEach(function (cartao) {
        const respostaCorreta = cartao.dataset.resposta;
        const opcoes = cartao.querySelectorAll("[data-opcao]");
        const feedback = cartao.querySelector(".feedback-desafio");

        opcoes.forEach(function (opcao) {
            opcao.addEventListener("click", function () {

                // Impedo que o mesmo desafio seja respondido novamente.
                if (cartao.dataset.respondido === "sim") {
                    return;
                }

                cartao.dataset.respondido = "sim";

                // Comparo a resposta escolhida com a correta.
                const respostaEscolhida = opcao.dataset.opcao;
                const acertou = respostaEscolhida === respostaCorreta;

                // Desativo as opções depois da resposta.
                opcoes.forEach(function (botao) {
                    botao.disabled = true;
                    botao.classList.remove("correta", "incorreta");
                });

                opcao.classList.add(acertou ? "correta" : "incorreta");

                // Destaco a resposta correta quando há um erro.
                if (!acertou) {
                    opcoes.forEach(function (botao) {
                        if (botao.dataset.opcao === respostaCorreta) {
                            botao.classList.add("correta");
                        }
                    });
                }

                // Mostro uma mensagem de acordo com a resposta.
                if (acertou) {
                    acertosDesafios++;

                    if (feedback) {
                        feedback.textContent = "Muito bem! Você acertou.";
                        feedback.className = "feedback-desafio correto";
                    }

                } else if (feedback) {
                    feedback.textContent =
                        "Resposta incorreta. Observe a orientação de segurança.";

                    feedback.className = "feedback-desafio incorreto";
                }

                // Atualizo o placar dos desafios.
                desafiosRespondidos++;

                if (placarDesafios) {
                    placarDesafios.textContent =
                        "Você acertou " + acertosDesafios +
                        " de " + desafiosRespondidos + " desafios.";
                }
            });
        });
    });


    // =====================================================
    // 3. AVALIAÇÃO FINAL DO MINI-CURSO
    // =====================================================

    // Localizo os elementos da avaliação.
    const painelAvaliacao = document.querySelector("#painelAvaliacao");
    const resultadoAvaliacao = document.querySelector("#resultadoAvaliacao");
    const numeroQuestao = document.querySelector("#numeroQuestao");
    const porcentagemProgresso = document.querySelector("#porcentagemProgresso");
    const progressoPreenchido = document.querySelector("#progressoPreenchido");
    const perguntaAvaliacao = document.querySelector("#perguntaAvaliacao");
    const alternativasAvaliacao = document.querySelector("#alternativasAvaliacao");
    const avisoAvaliacao = document.querySelector("#avisoAvaliacao");
    const botaoProxima = document.querySelector("#proximaQuestao");

    // Localizo os elementos do resultado.
    const tituloResultado = document.querySelector("#tituloResultado");
    const notaFinal = document.querySelector("#notaFinal");
    const mensagemFinal = document.querySelector("#mensagemFinal");
    const botaoCertificado = document.querySelector("#emitirCertificado");
    const botaoRefazer = document.querySelector("#refazerAvaliacao");
    const campoNomeCertificado = document.querySelector("#nomeCertificado");


    // Aqui cadastro as dez perguntas do meu minicurso.
    // O número em "correta" indica a posição da resposta certa.
    const perguntas = [
        {
            pergunta: "Qual atitude ajuda a proteger suas contas na internet?",
            alternativas: [
                "Usar a mesma senha em todos os sites",
                "Criar senhas fortes e diferentes",
                "Compartilhar a senha com amigos"
            ],
            correta: 1
        },
        {
            pergunta: "O que fazer ao receber um link suspeito?",
            alternativas: [
                "Clicar imediatamente",
                "Compartilhar com os contatos",
                "Não clicar e verificar a origem"
            ],
            correta: 2
        },
        {
            pergunta: "O que é phishing?",
            alternativas: [
                "Uma tentativa de golpe para roubar informações",
                "Um aplicativo de mensagens",
                "Um tipo de antivírus"
            ],
            correta: 0
        },
        {
            pergunta: "Como identificar uma mensagem suspeita?",
            alternativas: [
                "Verificando apenas a imagem",
                "Observando links, remetente e pedidos urgentes",
                "Confiando em qualquer mensagem recebida"
            ],
            correta: 1
        },
        {
            pergunta: "O que você deve fazer ao receber um pedido de Pix inesperado?",
            alternativas: [
                "Transferir imediatamente",
                "Enviar seus dados bancários",
                "Confirmar a solicitação por outro meio"
            ],
            correta: 2
        },
        {
            pergunta: "Qual é uma boa prática ao usar o WhatsApp?",
            alternativas: [
                "Compartilhar códigos de verificação",
                "Ativar a confirmação em duas etapas",
                "Aceitar todos os links recebidos"
            ],
            correta: 1
        },
        {
            pergunta: "O que fazer quando alguém solicita seu código de confirmação?",
            alternativas: [
                "Não compartilhar o código",
                "Enviar o código rapidamente",
                "Publicar o código nas redes sociais"
            ],
            correta: 0
        },
        {
            pergunta: "Como verificar se um site é confiável?",
            alternativas: [
                "Confiar apenas nas cores do site",
                "Verificar o endereço e a segurança da página",
                "Clicar em todos os anúncios"
            ],
            correta: 1
        },
        {
            pergunta: "Qual atitude ajuda a evitar golpes bancários?",
            alternativas: [
                "Informar a senha por telefone",
                "Instalar aplicativos desconhecidos",
                "Utilizar os canais oficiais do banco"
            ],
            correta: 2
        },
        {
            pergunta: "O que fazer ao perceber que caiu em um golpe?",
            alternativas: [
                "Ignorar o ocorrido",
                "Procurar imediatamente o banco e registrar a ocorrência",
                "Enviar mais dinheiro para resolver o problema"
            ],
            correta: 1
        }
    ];


    // Controlo a pergunta atual e a quantidade de acertos.
    let perguntaAtual = 0;
    let acertosAvaliacao = 0;
    let perguntaRespondida = false;


    // =====================================================
    // FUNÇÃO: MOSTRAR PERGUNTA
    // =====================================================

    // Exibo a pergunta e suas alternativas na tela.
    function mostrarPergunta() {

        // Confiro se os elementos necessários existem.
        if (!painelAvaliacao || !perguntaAvaliacao || !alternativasAvaliacao) {
            console.error("Não encontrei os elementos da avaliação no HTML. Confira os IDs.");
            return;
        }

        const questao = perguntas[perguntaAtual];

        // Mostro o número da questão.
        if (numeroQuestao) {
            numeroQuestao.textContent =
                "Questão " + (perguntaAtual + 1) + " de " + perguntas.length;
        }

        // Atualizo a barra de progresso.
        const progresso = ((perguntaAtual + 1) / perguntas.length) * 100;

        if (porcentagemProgresso) {
            porcentagemProgresso.textContent = Math.round(progresso) + "%";
        }

        if (progressoPreenchido) {
            progressoPreenchido.style.width = progresso + "%";
        }

        // Mostro a pergunta e limpo as alternativas anteriores.
        perguntaAvaliacao.textContent = questao.pergunta;
        alternativasAvaliacao.innerHTML = "";

        perguntaRespondida = false;

        // Exibo uma orientação para o participante.
        if (avisoAvaliacao) {
            avisoAvaliacao.textContent =
                "Selecione uma alternativa para continuar.";

            avisoAvaliacao.className = "aviso-avaliacao";
        }

        // Bloqueio o botão até que uma resposta seja escolhida.
        if (botaoProxima) {
            botaoProxima.disabled = true;

            botaoProxima.textContent =
                perguntaAtual === perguntas.length - 1
                    ? "Ver resultado"
                    : "Próxima questão";
        }

        // Crio os botões das alternativas.
        questao.alternativas.forEach(function (alternativa, indice) {

            const botao = document.createElement("button");

            botao.type = "button";
            botao.className = "alternativa-avaliacao";
            botao.textContent = alternativa;

            alternativasAvaliacao.appendChild(botao);

            // Verifico a resposta selecionada.
            botao.addEventListener("click", function () {

                if (perguntaRespondida) {
                    return;
                }

                perguntaRespondida = true;

                // Desativo todas as alternativas.
                alternativasAvaliacao.querySelectorAll("button").forEach(function (item) {
                    item.disabled = true;
                });

                // Verifico se a resposta está correta.
                if (indice === questao.correta) {

                    acertosAvaliacao++;
                    botao.classList.add("correta");

                    if (avisoAvaliacao) {
                        avisoAvaliacao.textContent = "Parabéns! Você acertou.";
                        avisoAvaliacao.className = "aviso-avaliacao correto";
                    }

                } else {

                    botao.classList.add("incorreta");

                    // Destaco a alternativa correta.
                    const botoes = alternativasAvaliacao.querySelectorAll("button");
                    botoes[questao.correta].classList.add("correta");

                    if (avisoAvaliacao) {
                        avisoAvaliacao.textContent =
                            "Resposta incorreta. Confira a alternativa destacada em verde.";

                        avisoAvaliacao.className = "aviso-avaliacao incorreto";
                    }
                }

                // Libero o botão para avançar.
                if (botaoProxima) {
                    botaoProxima.disabled = false;
                }
            });
        });
    }


    // =====================================================
    // FUNÇÃO: FINALIZAR AVALIAÇÃO
    // =====================================================

    // Calculo a nota e mostro o resultado.
    function finalizarAvaliacao() {

        const porcentagem = Math.round(
            (acertosAvaliacao / perguntas.length) * 100
        );

        // Defino a aprovação com pelo menos 70% de acertos.
        const aprovado = porcentagem >= 70;

        // Escondo as perguntas e mostro o resultado.
        if (painelAvaliacao) {
            painelAvaliacao.hidden = true;
        }

        if (resultadoAvaliacao) {
            resultadoAvaliacao.hidden = false;
        }

        // Atualizo o título de acordo com a nota.
        if (tituloResultado) {
            tituloResultado.textContent = aprovado
                ? "Parabéns! Você foi aprovado!"
                : "Continue estudando!";
        }

        // Mostro a quantidade de respostas corretas.
        if (notaFinal) {
            notaFinal.textContent =
                acertosAvaliacao + "/" + perguntas.length;
        }

        // Apresento o percentual final.
        const percentualFinal = document.querySelector("#percentualFinal");

        if (percentualFinal) {
            percentualFinal.textContent = porcentagem + "%";
        }

        // Mostro se o participante foi aprovado.
        const statusPontuacao = document.querySelector("#pontuacaoStatus");

        if (statusPontuacao) {
            statusPontuacao.textContent = aprovado
                ? "✓ Aprovado — pontuação mínima alcançada"
                : "• Não aprovado — é necessário atingir 70%";
        }

        if (resultadoAvaliacao) {
            resultadoAvaliacao.classList.toggle("reprovado", !aprovado);
        }

        // Atualizo o ícone do resultado.
        const iconeResultado = resultadoAvaliacao
            ? resultadoAvaliacao.querySelector(".resultado-icone span")
            : null;

        if (iconeResultado) {
            iconeResultado.textContent = aprovado ? "✓" : "!";
        }

        // Mostro uma orientação de acordo com o resultado.
        if (mensagemFinal) {
            mensagemFinal.textContent = aprovado
                ? "Você concluiu a avaliação e atingiu a pontuação necessária para receber seu certificado."
                : "Você precisa alcançar pelo menos 70% de acertos. Revise as aulas e tente novamente.";
        }

        // Libero o certificado somente para quem foi aprovado.
        if (botaoCertificado) {
            botaoCertificado.hidden = !aprovado;
        }

        // Mostro o campo de nome somente para quem foi aprovado.
        const areaNomeCertificado = document.querySelector(".campo-nome-certificado");

        if (areaNomeCertificado) {
            areaNomeCertificado.hidden = !aprovado;
        }

        // Guardo o resultado no navegador.
        const resultado = {
            acertos: acertosAvaliacao,
            total: perguntas.length,
            porcentagem: porcentagem,
            aprovado: aprovado,
            data: new Date().toLocaleDateString("pt-BR")
        };

        try {
            localStorage.setItem(
                "resultadoAvaliacaoInternetSemCiladas",
                JSON.stringify(resultado)
            );

        } catch (erro) {
            console.warn(
                "Não foi possível salvar o resultado neste navegador:",
                erro
            );
        }

        // Levo o participante até o resultado.
        if (resultadoAvaliacao) {
            resultadoAvaliacao.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        }
    }


    // =====================================================
    // BOTÃO: PRÓXIMA PERGUNTA
    // =====================================================

    if (botaoProxima) {
        botaoProxima.addEventListener("click", function () {

            // Só avanço depois que a pessoa responder.
            if (!perguntaRespondida) {
                return;
            }

            perguntaAtual++;

            // Exibo a próxima pergunta ou finalizo a avaliação.
            if (perguntaAtual < perguntas.length) {
                mostrarPergunta();

            } else {
                finalizarAvaliacao();
            }
        });
    }


    // =====================================================
    // BOTÃO: REFAZER AVALIAÇÃO
    // =====================================================

    if (botaoRefazer) {
        botaoRefazer.addEventListener("click", function () {

            // Reinicio a avaliação e zero os acertos.
            perguntaAtual = 0;
            acertosAvaliacao = 0;
            perguntaRespondida = false;

            // Escondo o resultado.
            if (resultadoAvaliacao) {
                resultadoAvaliacao.hidden = true;
            }

            // Mostro novamente as perguntas.
            if (painelAvaliacao) {
                painelAvaliacao.hidden = false;
            }

            // Limpo o nome digitado anteriormente.
            if (campoNomeCertificado) {
                campoNomeCertificado.value = "";
            }

            mostrarPergunta();

            // Volto para o início da avaliação.
            if (painelAvaliacao) {
                painelAvaliacao.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    }

    // A próxima parte continua com a emissão do certificado.
    // =====================================================
    // 4. EMISSÃO DO CERTIFICADO COM QR CODE
    // =====================================================

    // Libero a emissão somente para quem foi aprovado.
    if (botaoCertificado) {

        botaoCertificado.addEventListener("click", function () {

            // Recupero o nome digitado pelo participante.
            const campoNome = document.querySelector("#nomeCertificado");
            const nome = campoNome ? campoNome.value.trim() : "";

            // Verifico se o nome foi preenchido.
            if (!nome) {
                alert("Digite seu nome completo para emitir o certificado.");

                if (campoNome) {
                    campoNome.focus();
                }

                return;
            }

            // Confiro novamente se o participante alcançou a nota mínima.
            const aproveitamento = Math.round(
                (acertosAvaliacao / perguntas.length) * 100
            );

            if (aproveitamento < 70) {
                alert("É necessário alcançar pelo menos 70% para emitir o certificado.");
                return;
            }

            // Protejo o nome antes de inserir no HTML.
            const nomeSeguro = nome.replace(/[&<>"']/g, function (caractere) {

                const caracteres = {
                    "&": "&amp;",
                    "<": "&lt;",
                    ">": "&gt;",
                    '"': "&quot;",
                    "'": "&#39;"
                };

                return caracteres[caractere];
            });

            // Registro a data e crio um número para o certificado.
            const dataEmissao = new Date().toLocaleDateString("pt-BR");
            const numeroCertificado = "ISC-" + Date.now().toString().slice(-10);

            // Organizo as informações que serão colocadas no QR Code.
            const dadosQR = [
                "INTERNET SEM CILADAS",
                "Certificado de conclusao",
                "Participante: " + nome,
                "Aproveitamento: " + aproveitamento + "%",
                "Data: " + dataEmissao,
                "ID: " + numeroCertificado
            ].join("\n");

            // Abro uma nova página para montar o certificado.
            const janelaCertificado = window.open("", "_blank");

            // Aviso caso o navegador bloqueie a nova janela.
            if (!janelaCertificado) {
                alert("O navegador bloqueou a nova janela. Permita pop-ups para este site e tente novamente.");
                return;
            }

            // Preparo os dados para inserir no JavaScript da nova página.
            const dadosQREscapados = JSON.stringify(dadosQR)
                .replace(/</g, "\\u003c")
                .replace(/>/g, "\\u003e")
                .replace(/&/g, "\\u0026");

            // Escrevo o conteúdo visual do certificado.
            janelaCertificado.document.write(`
                <!DOCTYPE html>
                <html lang="pt-BR">

                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">

                    <title>Certificado - Internet sem Ciladas</title>

                    <!-- Carrego a biblioteca responsável pelo QR Code. -->
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"><\/script>

                    <style>

                        /* Configuro a impressão em formato A4 horizontal. */
                        @page {
                            size: A4 landscape;
                            margin: 0;
                        }

                        * {
                            box-sizing: border-box;
                        }

                        body {
                            margin: 0;
                            padding: 24px;
                            font-family: Arial, Helvetica, sans-serif;
                            background: #eef4fa;
                            color: #17365d;
                        }

                        /* Crio a moldura principal do certificado. */
                        .certificado {
                            width: min(100%, 1180px);
                            min-height: 720px;
                            margin: 0 auto;
                            padding: 38px 54px 52px;
                            position: relative;
                            overflow: hidden;
                            background: #ffffff;
                            border: 8px solid #17365d;
                            outline: 2px solid #0785c9;
                            outline-offset: -15px;
                            text-align: center;
                            box-shadow: 0 18px 48px rgba(23, 54, 93, 0.12);
                        }

                        .linha-superior {
                            width: 170px;
                            height: 6px;
                            margin: 0 auto 20px;
                            background: #0785c9;
                            border-radius: 10px;
                        }

                        /* Apresento a identidade visual do projeto. */
                        .marca {
                            color: #17365d;
                            font-size: 17px;
                            font-weight: 800;
                            letter-spacing: 2px;
                        }

                        .marca span {
                            color: #0785c9;
                        }

                        h1 {
                            margin: 28px 0 12px;
                            color: #17365d;
                            font-size: 34px;
                            letter-spacing: 2px;
                        }

                        .introducao {
                            margin-top: 20px;
                            color: #52657d;
                            font-size: 18px;
                        }

                        /* Destaco o nome do participante. */
                        .nome-participante {
                            display: inline-block;
                            max-width: 100%;
                            margin: 12px 0 22px;
                            padding: 10px 24px;
                            border-bottom: 2px solid #0785c9;
                            color: #087e8b;
                            font-size: 30px;
                            font-weight: 800;
                            overflow-wrap: anywhere;
                        }

                        .descricao {
                            max-width: 850px;
                            margin: 10px auto;
                            color: #34495e;
                            font-size: 16px;
                            line-height: 1.7;
                        }

                        .descricao strong {
                            color: #17365d;
                        }

                        /* Organizo os dados da conclusão do curso. */
                        .informacoes {
                            display: grid;
                            grid-template-columns: repeat(3, minmax(0, 1fr));
                            justify-content: center;
                            align-items: center;
                            gap: 20px;
                            max-width: 760px;
                            margin: 28px auto 0;
                            padding: 18px 12px;
                            background: #f2f7fc;
                            border: 1px solid #dce8f3;
                            border-radius: 12px;
                            color: #52657d;
                            font-size: 13px;
                            line-height: 1.6;
                        }

                        .informacoes > div {
                            min-width: 0;
                        }

                        .informacoes strong {
                            color: #0785c9;
                            letter-spacing: 0.5px;
                        }

                        /* Reservo o rodapé para assinaturas e QR Code. */
                        .rodape-certificado {
                            display: grid;
                            grid-template-columns: minmax(0, 1fr) 132px;
                            align-items: end;
                            gap: 22px;
                            width: 100%;
                            margin: 34px auto 0;
                            text-align: center;
                        }

                        .grade-assinaturas {
                            display: grid;
                            grid-template-columns: repeat(3, minmax(0, 1fr));
                            align-items: end;
                            gap: 16px;
                            min-width: 0;
                        }

                        .assinatura {
                            min-width: 0;
                            display: flex;
                            flex-direction: column;
                            justify-content: flex-end;
                            align-items: stretch;
                            padding: 0 5px;
                            color: #52657d;
                            font-size: 10px;
                            line-height: 1.45;
                            text-align: center;
                        }

                        /* Padronizo o espaço das assinaturas. */
                        .assinatura-manuscrita,
                        .assinatura-participante {
                            position: relative;
                            display: flex;
                            width: 100%;
                            height: 30px;
                            min-height: 30px;
                            align-items: flex-end;
                            justify-content: center;
                            margin: 0 0 7px;
                            padding: 0 4px 5px;
                            border: 0 !important;
                            border-radius: 0;
                            box-sizing: border-box;
                            background: transparent;
                            line-height: 1;
                        }

                        /* Desenho uma linha para cada assinatura. */
                        .assinatura-manuscrita::after,
                        .assinatura-participante::after {
                            content: "";
                            position: absolute;
                            left: 0;
                            right: 0;
                            bottom: 0;
                            height: 0;
                            border-bottom: 1.5px solid #8fa2b8;
                            transform: none !important;
                        }

                        .assinatura-participante {
                            display: block;
                            resize: none;
                        }

                        .assinatura strong,
                        .assinatura b {
                            display: block;
                            min-height: 18px;
                            margin-top: 0;
                        }

                        .assinatura strong {
                            margin-bottom: 3px;
                            color: #17365d;
                            font-size: 11px;
                            overflow-wrap: anywhere;
                        }

                        /* Apresento os nomes dos responsáveis pelo projeto. */
                        .assinatura-manuscrita {
                            display: block;
                            width: 100%;
                            min-height: 35px;
                            margin: 0 auto 7px;
                            padding-bottom: 5px;
                            border-bottom: 1px solid #17365d;
                            color: #17365d;
                            font-family: "Segoe Script", "Brush Script MT", cursive;
                            font-size: 21px;
                            font-style: italic;
                            line-height: 1.4;
                            transform: none;
                            white-space: nowrap;
                        }

                        /* Preparo a área para a assinatura do participante. */
                        .assinatura-participante {
                            display: block;
                            width: 100%;
                            max-width: 240px;
                            height: 48px;
                            margin: 0 auto 5px;
                            border: 0;
                            border-bottom: 1px solid #17365d;
                            background: #ffffff;
                            touch-action: none;
                            cursor: crosshair;
                        }

                        .controles-assinatura {
                            display: flex;
                            justify-content: center;
                            gap: 5px;
                            margin: 5px 0 7px;
                        }

                        .controles-assinatura button {
                            padding: 4px 7px;
                            border: 1px solid #0785c9;
                            border-radius: 4px;
                            background: #ffffff;
                            color: #075b88;
                            font-size: 8px;
                            cursor: pointer;
                        }

                        .assinatura span {
                            display: block;
                            color: #718198;
                            font-size: 9px;
                        }

                        /* Organizo a área do QR Code. */
                        .area-qr {
                            width: 132px;
                            min-width: 132px;
                            padding: 9px 7px;
                            justify-self: end;
                            text-align: center;
                            background: #f7faff;
                            border: 1px solid #dce8f3;
                            border-radius: 12px;
                        }

                        #qrcode {
                            display: flex;
                            width: 112px;
                            height: 112px;
                            margin: 0 auto;
                            align-items: center;
                            justify-content: center;
                            padding: 4px;
                            background: #ffffff;
                            border: 1px solid #dce6f0;
                            border-radius: 6px;
                        }

                        #qrcode img,
                        #qrcode canvas {
                            display: block;
                            margin: 0 auto;
                        }

                        .texto-qr {
                            display: block;
                            margin-top: 7px;
                            color: #52657d;
                            font-size: 9px;
                            line-height: 1.35;
                        }

                        .status-qr {
                            display: block;
                            margin-top: 4px;
                            color: #16845b;
                            font-size: 8px;
                            font-weight: 700;
                        }

                        .numero-certificado {
                            position: absolute;
                            left: 60px;
                            bottom: 22px;
                            color: #8293a8;
                            font-size: 9px;
                        }

                        /* Estilizo o botão de impressão. */
                        .botao-imprimir {
                            display: block;
                            margin: 22px auto;
                            padding: 13px 23px;
                            border: 0;
                            border-radius: 8px;
                            background: #0785c9;
                            color: #ffffff;
                            font-size: 15px;
                            font-weight: 700;
                            cursor: pointer;
                        }

                        .botao-imprimir:hover {
                            background: #05699f;
                        }

                        /* Ajusto o certificado para impressão em A4. */
                        @media print {

                            @page {
                                size: A4 landscape;
                                margin: 0;
                            }

                            html, body {
                                width: 297mm;
                                height: 210mm;
                                margin: 0;
                                padding: 0;
                                background: #ffffff;
                                print-color-adjust: exact;
                                -webkit-print-color-adjust: exact;
                            }

                            .certificado {
                                width: 297mm;
                                height: 210mm;
                                min-height: 210mm;
                                max-width: none;
                                margin: 0;
                                padding: 18mm 19mm 17mm;
                                border-width: 2.5mm;
                                outline-offset: -4mm;
                                box-shadow: none;
                                overflow: hidden;
                                break-inside: avoid;
                                page-break-inside: avoid;
                            }

                            h1 {
                                margin-top: 5mm;
                                font-size: 27pt;
                            }

                            .introducao {
                                margin-top: 4mm;
                            }

                            .nome-participante {
                                margin: 2mm 0 4mm;
                                font-size: 25pt;
                            }

                            .descricao {
                                margin: 3mm auto;
                                font-size: 11pt;
                                line-height: 1.45;
                            }

                            .informacoes {
                                margin-top: 5mm;
                                padding: 3mm 2mm;
                                gap: 4mm;
                                font-size: 9pt;
                            }

                            .rodape-certificado {
                                grid-template-columns: minmax(0, 1fr) 32mm;
                                gap: 5mm;
                                margin-top: 8mm;
                            }

                            .grade-assinaturas {
                                gap: 4mm;
                            }

                            .assinatura-manuscrita,
                            .assinatura-participante {
                                position: relative;
                                height: 30px;
                                min-height: 30px;
                                margin-bottom: 7px;
                                border: 0 !important;
                            }

                            .assinatura-manuscrita::after,
                            .assinatura-participante::after {
                                left: 0;
                                right: 0;
                                bottom: 0;
                                border-bottom: 1.5px solid #8fa2b8;
                                transform: none !important;
                            }

                            .assinatura-manuscrita {
                                min-height: 10mm;
                                font-size: 15pt;
                            }

                            .assinatura-participante {
                                height: 12mm;
                            }

                            .area-qr {
                                width: 32mm;
                                min-width: 32mm;
                                padding: 2mm;
                            }

                            #qrcode {
                                width: 27mm;
                                height: 27mm;
                                padding: 1mm;
                            }

                            #qrcode img,
                            #qrcode canvas {
                                width: 25mm !important;
                                height: 25mm !important;
                            }

                            .texto-qr {
                                font-size: 6.5pt;
                            }

                            .status-qr,
                            .controles-assinatura,
                            .botao-imprimir {
                                display: none !important;
                            }

                            .numero-certificado {
                                left: 19mm;
                                bottom: 8mm;
                                font-size: 7pt;
                            }
                        }

                        /* Adapto o certificado para celulares. */
                        @media screen and (max-width: 700px) {

                            body {
                                padding: 8px;
                            }

                            .certificado {
                                min-height: auto;
                                padding: 35px 25px 65px;
                            }

                            h1 {
                                font-size: 25px;
                            }

                            .nome-participante {
                                min-width: 0;
                                font-size: 23px;
                            }

                            .rodape-certificado {
                                grid-template-columns: 1fr;
                                justify-items: center;
                                text-align: center;
                            }

                            .grade-assinaturas {
                                width: 100%;
                                grid-template-columns: 1fr;
                                gap: 22px;
                            }

                            .area-qr {
                                justify-self: center;
                            }

                            .informacoes {
                                grid-template-columns: 1fr;
                                gap: 12px;
                            }

                            .numero-certificado {
                                left: 20px;
                                bottom: 15px;
                            }
                        }

                        /* Alinho as três assinaturas na mesma altura. */
                        .grade-assinaturas {
                            align-items: end;
                        }

                        .grade-assinaturas .assinatura {
                            display: flex;
                            flex-direction: column;
                            justify-content: flex-end;
                            align-items: stretch;
                        }

                        .grade-assinaturas .assinatura-manuscrita {
                            display: flex;
                            width: 100%;
                            height: 48px;
                            min-height: 48px;
                            margin: 0 0 5px;
                            padding: 0 4px 5px;
                            align-items: flex-end;
                            justify-content: center;
                            border: 0;
                            border-bottom: 1px solid #17365d;
                            box-sizing: border-box;
                            transform: none !important;
                            line-height: 1.2;
                        }

                        .grade-assinaturas .assinatura-participante {
                            display: block;
                            width: 100%;
                            max-width: none;
                            height: 48px;
                            min-height: 48px;
                            margin: 0 0 5px;
                            padding: 0 4px;
                            border: 0;
                            border-bottom: 1px solid #17365d;
                            border-radius: 0;
                            box-sizing: border-box;
                            background: transparent;
                        }

                        @media print {

                            .grade-assinaturas .assinatura-manuscrita,
                            .grade-assinaturas .assinatura-participante {
                                height: 48px;
                                min-height: 48px;
                                margin-bottom: 5px;
                                transform: none !important;
                            }

                            .controles-assinatura {
                                display: none !important;
                            }
                        }

                    </style>
                </head>

                <body>

                    <main class="certificado">

                        <div class="linha-superior"></div>

                        <!-- Mostro a identidade visual do meu projeto. -->
                        <div class="marca">
                            🛡️ INTERNET <span>SEM CILADAS</span>
                        </div>

                        <h1>CERTIFICADO DE CONCLUSÃO</h1>

                        <p class="introducao">Certificamos que</p>

                        <!-- Apresento o nome do participante. -->
                        <div class="nome-participante">${nomeSeguro}</div>

                        <p class="descricao">
                            concluiu com êxito o minicurso
                            <strong>Internet sem Ciladas</strong>,
                            desenvolvido para promover a inclusão digital
                            e a segurança no uso da Internet.
                        </p>

                        <!-- Apresento os dados da avaliação. -->
                        <div class="informacoes">

                            <div>
                                <strong>APROVEITAMENTO</strong><br>
                                ${aproveitamento}%
                            </div>

                            <div>
                                <strong>QUESTÕES CORRETAS</strong><br>
                                ${acertosAvaliacao} de ${perguntas.length}
                            </div>

                            <div>
                                <strong>DATA DE EMISSÃO</strong><br>
                                ${dataEmissao}
                            </div>

                        </div>

                        <div class="rodape-certificado">

                            <!-- Identifico os responsáveis pelo projeto. -->
                            <div class="grade-assinaturas">

                                <div class="assinatura">

                                    <span class="assinatura-manuscrita">
                                        Valdir Sales
                                    </span>

                                    <strong>Valdir Barboza Sales</strong>

                                    <span>Responsável pelo projeto</span>

                                </div>

                                <div class="assinatura">

                                    <span class="assinatura-manuscrita">
                                        Joselia Sales
                                    </span>

                                    <strong>Joselia de Paula Dias Sales</strong>

                                    <span>Responsável pelo projeto</span>

                                </div>

                                <div class="assinatura">

                                    <!-- Reservo espaço para a assinatura do participante. -->
                                    <canvas
                                        id="assinaturaParticipante"
                                        class="assinatura-participante"
                                        width="480"
                                        height="96"
                                        aria-label="Área opcional para o participante desenhar sua assinatura">
                                    </canvas>

                                    <div class="controles-assinatura" id="controlesAssinatura">

                                        <button type="button" id="limparAssinatura">
                                            Limpar
                                        </button>

                                        <button type="button" id="semAssinatura">
                                            Continuar sem assinar
                                        </button>

                                    </div>

                                    <strong>Participante</strong>

                                    <span id="statusAssinatura">
                                        Assinatura opcional — desenhe acima
                                    </span>

                                </div>

                            </div>

                            <!-- Reservo o espaço para o QR Code. -->
                            <div class="area-qr">

                                <div
                                    id="qrcode"
                                    aria-label="QR Code com os dados do certificado">
                                </div>

                                <span class="texto-qr">
                                    Escaneie para consultar os dados do certificado
                                </span>

                                <span class="status-qr" id="statusQr">
                                    QR Code em preparação
                                </span>

                            </div>

                        </div>

                        <!-- Identifico o número do certificado. -->
                        <div class="numero-certificado">
                            Identificação: ${numeroCertificado}
                        </div>

                    </main>

                    <!-- Permito imprimir ou salvar o certificado em PDF. -->
                    <button class="botao-imprimir" id="botaoImprimir" type="button">
                        Preparando certificado...
                    </button>

                    <script>

                        // Recebo os dados preparados na página principal.
                        const dadosDoCertificado = ${dadosQREscapados};

                        // Localizo a área de assinatura.
                        const telaAssinatura = document.getElementById("assinaturaParticipante");

                        const contextoAssinatura = telaAssinatura.getContext("2d");

                        const botaoLimparAssinatura = document.getElementById("limparAssinatura");

                        const botaoSemAssinatura = document.getElementById("semAssinatura");

                        const statusAssinatura = document.getElementById("statusAssinatura");

                        let desenhando = false;
                        let participanteAssinou = false;

                        // Configuro o traço da assinatura.
                        contextoAssinatura.strokeStyle = "#17365d";
                        contextoAssinatura.lineWidth = 3;
                        contextoAssinatura.lineCap = "round";
                        contextoAssinatura.lineJoin = "round";

                        // Calculo a posição do toque ou do mouse.
                        function posicaoDoToque(evento) {

                            const retangulo = telaAssinatura.getBoundingClientRect();

                            return {
                                x: (evento.clientX - retangulo.left) *
                                    (telaAssinatura.width / retangulo.width),

                                y: (evento.clientY - retangulo.top) *
                                    (telaAssinatura.height / retangulo.height)
                            };
                        }

                        // Inicio o desenho da assinatura.
                        function iniciarAssinatura(evento) {

                            evento.preventDefault();

                            desenhando = true;

                            const ponto = posicaoDoToque(evento);

                            contextoAssinatura.beginPath();

                            contextoAssinatura.moveTo(ponto.x, ponto.y);
                        }

                        // Desenho a assinatura conforme o movimento.
                        function desenharAssinatura(evento) {

                            if (!desenhando) return;

                            evento.preventDefault();

                            const ponto = posicaoDoToque(evento);

                            contextoAssinatura.lineTo(ponto.x, ponto.y);

                            contextoAssinatura.stroke();

                            participanteAssinou = true;

                            statusAssinatura.textContent =
                                "Assinatura do participante registrada";
                        }

                        // Finalizo o desenho.
                        function finalizarAssinatura() {
                            desenhando = false;
                        }

                        // Configuro os movimentos do mouse e do toque.
                        telaAssinatura.addEventListener("pointerdown", iniciarAssinatura);

                        telaAssinatura.addEventListener("pointermove", desenharAssinatura);

                        telaAssinatura.addEventListener("pointerup", finalizarAssinatura);

                        telaAssinatura.addEventListener("pointerleave", finalizarAssinatura);

                        telaAssinatura.addEventListener("pointercancel", finalizarAssinatura);

                        // Permito apagar e refazer a assinatura.
                        botaoLimparAssinatura.addEventListener("click", function () {

                            contextoAssinatura.clearRect(
                                0,
                                0,
                                telaAssinatura.width,
                                telaAssinatura.height
                            );

                            participanteAssinou = false;

                            statusAssinatura.textContent =
                                "Assinatura opcional — desenhe acima";
                        });

                        // Permito continuar sem assinatura.
                        botaoSemAssinatura.addEventListener("click", function () {

                            contextoAssinatura.clearRect(
                                0,
                                0,
                                telaAssinatura.width,
                                telaAssinatura.height
                            );

                            participanteAssinou = false;

                            statusAssinatura.textContent =
                                "Participante optou por não assinar";
                        });

                        // Localizo o botão de impressão.
                        const botaoImprimir = document.getElementById("botaoImprimir");

                        // Inicio o botão bloqueado enquanto preparo o QR Code.
                        botaoImprimir.disabled = true;

                        // Atualizo a mensagem de carregamento.
                        botaoImprimir.textContent = "Preparando certificado...";

                        // Preparo o QR Code e libero a impressão.
                        function prepararCertificado() {

                            const statusQr = document.getElementById("statusQr");

                            const areaQr = document.getElementById("qrcode");

                            // Verifico se a biblioteca está disponível.
                            if (typeof QRCode === "undefined") {

                                if (statusQr) {
                                    statusQr.textContent = "Não foi possível gerar o QR Code";

                                    statusQr.style.color = "#b54747";
                                }

                                // Não deixo o botão travado se a biblioteca falhar.
                                botaoImprimir.disabled = false;

                                botaoImprimir.textContent =
                                    "Imprimir ou salvar em PDF";

                                return;
                            }

                            try {

                                // Limpo a área antes de gerar o código.
                                areaQr.innerHTML = "";

                                // Gero o QR Code com os dados do certificado.
                                new QRCode(areaQr, {

                                    text: dadosDoCertificado,

                                    width: 104,

                                    height: 104,

                                    colorDark: "#17365d",

                                    colorLight: "#ffffff",

                                    correctLevel: QRCode.CorrectLevel.M

                                });

                                // Verifico se o QR Code apareceu.
                                setTimeout(function () {

                                    const qrRenderizado =
                                        areaQr.querySelector("canvas, img");

                                    if (!qrRenderizado) {

                                        statusQr.textContent =
                                            "Falha ao gerar o QR Code";

                                        statusQr.style.color = "#b54747";

                                    } else {

                                        statusQr.textContent =
                                            "QR Code gerado";
                                    }

                                    // Libero o botão de impressão.
                                    botaoImprimir.disabled = false;

                                    botaoImprimir.textContent =
                                        "Imprimir ou salvar em PDF";

                                }, 350);

                            } catch (erro) {

                                // Informo quando ocorre algum problema.
                                console.error("Erro ao gerar QR Code:", erro);

                                statusQr.textContent = "Erro ao gerar QR Code";

                                statusQr.style.color = "#b54747";

                                botaoImprimir.disabled = false;

                                botaoImprimir.textContent =
                                    "Imprimir ou salvar em PDF";
                            }
                        }

                        // Carrego a biblioteca alternativa se necessário.
                        function carregarQRCode() {

                            if (typeof QRCode !== "undefined") {
                                prepararCertificado();
                                return;
                            }

                            const alternativa = document.createElement("script");

                            alternativa.src =
                                "https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js";

                            alternativa.onload = prepararCertificado;

                            alternativa.onerror = function () {

                                const statusQr =
                                    document.getElementById("statusQr");

                                statusQr.textContent =
                                    "Falha ao carregar a biblioteca do QR Code";

                                statusQr.style.color = "#b54747";

                                botaoImprimir.disabled = false;

                                botaoImprimir.textContent =
                                    "Imprimir ou salvar em PDF";
                            };

                            document.head.appendChild(alternativa);
                        }

                        // Inicio o carregamento sem depender do evento window.load.
                        carregarQRCode();

                        // Abro a janela de impressão quando o botão for clicado.
                        botaoImprimir.addEventListener("click", function () {

                            window.print();

                        });

                    <\/script>

                </body>
                </html>
            `);

            // Finalizo a montagem da página do certificado.
            janelaCertificado.document.close();

        });
    }
    // =====================================================
    // 5. AVALIAÇÕES COMPARTILHADAS
    // =====================================================

    // Meu formulário de opinião é controlado pelo arquivo
    // avaliacoes-compartilhadas.js, conectado ao banco on-line.


    // =====================================================
    // 6. INICIALIZAÇÃO DA AVALIAÇÃO
    // =====================================================

    // Quando a página abre, mostro a primeira pergunta.
    if (painelAvaliacao && perguntas.length > 0) {
        mostrarPergunta();
    }

});