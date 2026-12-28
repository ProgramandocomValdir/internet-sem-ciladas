// =============================================================
// INTERNET SEM CILADAS — JAVASCRIPT PRINCIPAL
// Aqui eu organizo as interações do minicurso: menu, desafios,
// avaliação final, certificado e formulário de opinião.
// =============================================================

// Espero o HTML carregar para garantir que todos os elementos
// que vou utilizar já estejam disponíveis na página.
document.addEventListener("DOMContentLoaded", function () {

    // =====================================================
    // 1. MENU RESPONSIVO
    // =====================================================

    // Primeiro, localizo o botão e o menu de navegação.
    const botaoMenu = document.querySelector(".menu-toggle");
    const menu = document.querySelector(".menu");

    // Só adiciono os eventos se os dois elementos existirem.
    if (botaoMenu && menu) {

        // Quando clico no botão, mostro ou escondo as opções do menu.
        botaoMenu.addEventListener("click", function () {
            const menuEstaAberto = menu.classList.toggle("ativo");

            // Atualizo este atributo para ajudar leitores de tela.
            botaoMenu.setAttribute("aria-expanded", String(menuEstaAberto));
        });

        // Quando uma opção é escolhida, fecho o menu no celular.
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

    // Aqui seleciono os cartões dos desafios e o local do placar.
    const desafios = document.querySelectorAll(".desafio-card");
    const placarDesafios = document.querySelector("#placarDesafios");

    // Estas variáveis guardam o desempenho nos desafios práticos.
    let acertosDesafios = 0;
    let desafiosRespondidos = 0;

    // Percorro cada cartão para configurar suas alternativas.
    desafios.forEach(function (cartao) {
        const respostaCorreta = cartao.dataset.resposta;
        const opcoes = cartao.querySelectorAll("[data-opcao]");
        const feedback = cartao.querySelector(".feedback-desafio");

        opcoes.forEach(function (opcao) {
            opcao.addEventListener("click", function () {

                // Não deixo a mesma pessoa responder duas vezes ao mesmo desafio.
                if (cartao.dataset.respondido === "sim") {
                    return;
                }

                // Registro que este desafio já foi respondido.
                cartao.dataset.respondido = "sim";

                // Eu verifico se a resposta escolhida está correta.
                const respostaEscolhida = opcao.dataset.opcao;
                const acertou = respostaEscolhida === respostaCorreta;

                // Desativo as opções e marco visualmente a resposta escolhida.
                opcoes.forEach(function (botao) {
                    botao.disabled = true;
                    botao.classList.remove("correta", "incorreta");
                });
                opcao.classList.add(acertou ? "correta" : "incorreta");

                // Eu mostro a alternativa correta em verde quando há um erro.
                if (!acertou) {
                    opcoes.forEach(function (botao) {
                        if (botao.dataset.opcao === respostaCorreta) {
                            botao.classList.add("correta");
                        }
                    });
                }

                // Mostro um retorno verde para acerto e vermelho suave para erro.
                if (acertou) {
                    acertosDesafios++;
                    if (feedback) {
                        feedback.textContent = "Muito bem! Você acertou.";
                        feedback.className = "feedback-desafio correto";
                    }
                } else if (feedback) {
                    feedback.textContent = "Resposta incorreta. Observe a orientação de segurança.";
                    feedback.className = "feedback-desafio incorreto";
                }

                // Atualizo o total de desafios respondidos e o placar.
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

    // Primeiro localizo os elementos que mostram as perguntas e o progresso.
    const painelAvaliacao = document.querySelector("#painelAvaliacao");
    const resultadoAvaliacao = document.querySelector("#resultadoAvaliacao");
    const numeroQuestao = document.querySelector("#numeroQuestao");
    const porcentagemProgresso = document.querySelector("#porcentagemProgresso");
    const progressoPreenchido = document.querySelector("#progressoPreenchido");
    const perguntaAvaliacao = document.querySelector("#perguntaAvaliacao");
    const alternativasAvaliacao = document.querySelector("#alternativasAvaliacao");
    const avisoAvaliacao = document.querySelector("#avisoAvaliacao");
    const botaoProxima = document.querySelector("#proximaQuestao");

    // Também localizo os elementos que aparecem quando a avaliação termina.
    const tituloResultado = document.querySelector("#tituloResultado");
    const notaFinal = document.querySelector("#notaFinal");
    const mensagemFinal = document.querySelector("#mensagemFinal");
    const botaoCertificado = document.querySelector("#emitirCertificado");
    const botaoRefazer = document.querySelector("#refazerAvaliacao");
    const campoNomeCertificado = document.querySelector("#nomeCertificado");

    // Estas são as dez perguntas do minicurso.
    // Em "correta", uso 0 para a primeira opção, 1 para a segunda e 2 para a terceira.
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

    // Estas variáveis acompanham a pergunta atual e os acertos do participante.
    let perguntaAtual = 0;
    let acertosAvaliacao = 0;
    let perguntaRespondida = false;


    // -----------------------------------------------------
    // FUNÇÃO: MOSTRAR PERGUNTA
    // -----------------------------------------------------

    // Esta função monta na tela a pergunta e suas alternativas.
    function mostrarPergunta() {

        // Antes de continuar, confirmo se os elementos necessários existem.
        if (!painelAvaliacao || !perguntaAvaliacao || !alternativasAvaliacao) {
            console.error("Não encontrei os elementos da avaliação no HTML. Confira os IDs.");
            return;
        }

        // Pego os dados da pergunta que será exibida.
        const questao = perguntas[perguntaAtual];

        // Mostro ao participante em qual pergunta ele está.
        if (numeroQuestao) {
            numeroQuestao.textContent =
                "Questão " + (perguntaAtual + 1) + " de " + perguntas.length;
        }

        // Calculo e atualizo a porcentagem da barra de progresso.
        const progresso = ((perguntaAtual + 1) / perguntas.length) * 100;

        if (porcentagemProgresso) {
            porcentagemProgresso.textContent = Math.round(progresso) + "%";
        }

        if (progressoPreenchido) {
            progressoPreenchido.style.width = progresso + "%";
        }

        // Insiro o texto da pergunta e limpo as alternativas anteriores.
        perguntaAvaliacao.textContent = questao.pergunta;
        alternativasAvaliacao.innerHTML = "";

        // Cada nova pergunta começa aguardando uma resposta.
        perguntaRespondida = false;

        if (avisoAvaliacao) {
            avisoAvaliacao.textContent = "Selecione uma alternativa para continuar.";
            avisoAvaliacao.className = "aviso-avaliacao";
        }

        // O botão de avançar fica bloqueado até a pessoa escolher uma opção.
        if (botaoProxima) {
            botaoProxima.disabled = true;
            botaoProxima.textContent =
                perguntaAtual === perguntas.length - 1
                    ? "Ver resultado"
                    : "Próxima questão";
        }

        // Crio um botão para cada alternativa cadastrada na pergunta.
        questao.alternativas.forEach(function (alternativa, indice) {
            const botao = document.createElement("button");
            botao.type = "button";
            botao.className = "alternativa-avaliacao";
            botao.textContent = alternativa;

            // Coloco a alternativa dentro da área reservada no HTML.
            alternativasAvaliacao.appendChild(botao);

            // Quando a pessoa escolhe, verifico se a opção está correta.
            botao.addEventListener("click", function () {

                // Bloqueio novas respostas para a mesma pergunta.
                if (perguntaRespondida) {
                    return;
                }

                perguntaRespondida = true;

                // Desativo todas as opções para evitar alteração da resposta.
                alternativasAvaliacao.querySelectorAll("button").forEach(function (item) {
                    item.disabled = true;
                });

                if (indice === questao.correta) {
                    acertosAvaliacao++;
                    botao.classList.add("correta");

                    if (avisoAvaliacao) {
                        avisoAvaliacao.textContent = "Parabéns! Você acertou.";
                        avisoAvaliacao.className = "aviso-avaliacao correto";
                    }
                } else {
                    botao.classList.add("incorreta");

                    // Também destaco qual era a alternativa correta.
                    const botoes = alternativasAvaliacao.querySelectorAll("button");
                    botoes[questao.correta].classList.add("correta");

                    if (avisoAvaliacao) {
                        avisoAvaliacao.textContent =
                            "Resposta incorreta. Confira a alternativa destacada em verde.";
                        avisoAvaliacao.className = "aviso-avaliacao incorreto";
                    }
                }

                // Depois da resposta, libero o botão para continuar.
                if (botaoProxima) {
                    botaoProxima.disabled = false;
                }
            });
        });
    }


    // -----------------------------------------------------
    // FUNÇÃO: FINALIZAR AVALIAÇÃO
    // -----------------------------------------------------

    // Esta função calcula a nota e apresenta o resultado final.
    function finalizarAvaliacao() {
        const porcentagem = Math.round(
            (acertosAvaliacao / perguntas.length) * 100
        );

        // A aprovação exige pelo menos 70% de acertos.
        const aprovado = porcentagem >= 70;

        // Escondo as perguntas e mostro o painel de resultado.
        if (painelAvaliacao) {
            painelAvaliacao.hidden = true;
        }

        if (resultadoAvaliacao) {
            resultadoAvaliacao.hidden = false;
        }

        // Atualizo o título de acordo com o desempenho.
        if (tituloResultado) {
            tituloResultado.textContent = aprovado
                ? "Parabéns! Você foi aprovado!"
                : "Continue estudando!";
        }

        // Mostro os acertos e o percentual em uma única frase.
        // Assim evito duplicar o /100 caso o HTML tenha uma nota fixa ao lado.
        if (notaFinal) {
            notaFinal.textContent =
                acertosAvaliacao + "/" + perguntas.length;
        }

        const percentualFinal = document.querySelector("#percentualFinal");
        if (percentualFinal) {
            percentualFinal.textContent = porcentagem + "%";
        }

        const statusPontuacao = document.querySelector("#pontuacaoStatus");
        if (statusPontuacao) {
            statusPontuacao.textContent = aprovado
                ? "✓ Aprovado — pontuação mínima alcançada"
                : "• Não aprovado — é necessário atingir 70%";
        }

        if (resultadoAvaliacao) {
            resultadoAvaliacao.classList.toggle("reprovado", !aprovado);
        }

        const iconeResultado = resultadoAvaliacao
            ? resultadoAvaliacao.querySelector(".resultado-icone span")
            : null;
        if (iconeResultado) {
            iconeResultado.textContent = aprovado ? "✓" : "!";
        }

        // Apresento uma orientação de acordo com a aprovação.
        if (mensagemFinal) {
            mensagemFinal.textContent = aprovado
                ? "Você concluiu a avaliação e atingiu a pontuação necessária para receber seu certificado."
                : "Você precisa alcançar pelo menos 70% de acertos. Revise as aulas e tente novamente.";
        }

        // Só permito emitir o certificado quando a pessoa é aprovada.
        if (botaoCertificado) {
            botaoCertificado.hidden = !aprovado;
        }

        // O campo de nome também só aparece para quem foi aprovado.
        const areaNomeCertificado = document.querySelector(".campo-nome-certificado");
        if (areaNomeCertificado) {
            areaNomeCertificado.hidden = !aprovado;
        }

        // Guardo o resultado neste navegador para manter um histórico local.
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
            console.warn("Não foi possível salvar o resultado neste navegador:", erro);
        }

        // Levo a tela até o resultado para facilitar a visualização.
        if (resultadoAvaliacao) {
            resultadoAvaliacao.scrollIntoView({ behavior: "smooth", block: "center" });
        }
    }


    // -----------------------------------------------------
    // BOTÃO: PRÓXIMA PERGUNTA
    // -----------------------------------------------------

    if (botaoProxima) {
        botaoProxima.addEventListener("click", function () {

            // Não avanço enquanto a pergunta atual não tiver resposta.
            if (!perguntaRespondida) {
                return;
            }

            perguntaAtual++;

            // Se ainda houver perguntas, mostro a próxima.
            if (perguntaAtual < perguntas.length) {
                mostrarPergunta();
            } else {
                // Quando todas forem respondidas, calculo o resultado.
                finalizarAvaliacao();
            }
        });
    }


    // -----------------------------------------------------
    // BOTÃO: REFAZER AVALIAÇÃO
    // -----------------------------------------------------

    if (botaoRefazer) {
        botaoRefazer.addEventListener("click", function () {

            // Volto para a primeira pergunta e zero a pontuação.
            perguntaAtual = 0;
            acertosAvaliacao = 0;
            perguntaRespondida = false;

            // Escondo o resultado e volto a mostrar as perguntas.
            if (resultadoAvaliacao) {
                resultadoAvaliacao.hidden = true;
            }

            if (painelAvaliacao) {
                painelAvaliacao.hidden = false;
            }

            // Limpo o nome digitado anteriormente para evitar confusão.
            if (campoNomeCertificado) {
                campoNomeCertificado.value = "";
            }

            mostrarPergunta();

            if (painelAvaliacao) {
                painelAvaliacao.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });
    }


    // =====================================================
    // 4. EMISSÃO DO CERTIFICADO PROFISSIONAL COM QR CODE
    // =====================================================

    // O botão só aparece para quem atingiu a nota mínima da avaliação.
    if (botaoCertificado) {
        botaoCertificado.addEventListener("click", function () {

            // Recupero o nome digitado no campo que aparece na própria página.
            const campoNome = document.querySelector("#nomeCertificado");
            const nome = campoNome ? campoNome.value.trim() : "";

            // Não gero o certificado se o campo estiver vazio.
            if (!nome) {
                alert("Digite seu nome completo para emitir o certificado.");
                if (campoNome) {
                    campoNome.focus();
                }
                return;
            }

            // Também confiro se o participante realmente foi aprovado.
            const aproveitamento = Math.round(
                (acertosAvaliacao / perguntas.length) * 100
            );

            if (aproveitamento < 70) {
                alert("É necessário alcançar pelo menos 70% para emitir o certificado.");
                return;
            }

            // Escapo os caracteres especiais antes de inserir o nome no HTML.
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

            // Registro a data e crio um código de identificação para este certificado.
            const dataEmissao = new Date().toLocaleDateString("pt-BR");
            const numeroCertificado = "ISC-" + Date.now().toString().slice(-10);

            // Preparo as informações que serão lidas quando o QR Code for escaneado.
            // Nesta versão, o QR Code mostra os dados; ele ainda não valida o certificado online.
            // Eu mantenho no QR Code os dados essenciais para facilitar a leitura.
            const dadosQR = [
                "INTERNET SEM CILADAS",
                "Certificado de conclusao",
                "Participante: " + nome,
                "Aproveitamento: " + aproveitamento + "%",
                "Data: " + dataEmissao,
                "ID: " + numeroCertificado
            ].join("\n");

            // Abro uma nova janela para montar o certificado em uma página separada.
            const janelaCertificado = window.open("", "_blank");

            if (!janelaCertificado) {
                alert("O navegador bloqueou a nova janela. Permita pop-ups para este site e tente novamente.");
                return;
            }

            // Transformo os dados do QR Code em uma string segura para o JavaScript da nova página.
            const dadosQREscapados = JSON.stringify(dadosQR)
                .replace(/</g, "\\u003c")
                .replace(/>/g, "\\u003e")
                .replace(/&/g, "\\u0026");

            // Escrevo o certificado com a identidade visual azul-marinho e azul-ciano do curso.
            janelaCertificado.document.write(`
                <!DOCTYPE html>
                <html lang="pt-BR">
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <title>Certificado - Internet sem Ciladas</title>

                    <!-- Biblioteca externa usada para desenhar o QR Code. -->
                    <script src="https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js"><\/script>

                    <style>
                        /* Preparo a página para impressão em A4 na horizontal. */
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

                        /* Esta é a moldura principal do certificado. */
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

                        /* Apresento a marca do projeto no alto do documento. */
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

                        /* Dou destaque ao nome de quem concluiu o minicurso. */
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

                        /* Organizo os dados de aproveitamento, acertos e data. */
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

                        /* Reservo a parte inferior para as três assinaturas e o QR Code. */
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

                        /* Linha reta, na mesma altura, nas três assinaturas. */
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
                            display: block;
                            margin-bottom: 3px;
                            color: #17365d;
                            font-size: 11px;
                            overflow-wrap: anywhere;
                        }

                        /* Uso uma fonte cursiva para representar visualmente as assinaturas dos responsáveis. */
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

                        @media print {
                            .controles-assinatura {
                                display: none !important;
                            }
                        }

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

                        /* Na impressão, retiro o fundo externo e o botão. */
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

                        /* Em telas pequenas, deixo os dados do rodapé empilhados. */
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


                        /* Eu alinho as três assinaturas na mesma altura, sem inclinar as linhas. */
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
                        }

                    </style>
                </head>

                <body>
                    <main class="certificado">
                        <div class="linha-superior"></div>

                        <!-- Identificação visual do minicurso. -->
                        <div class="marca">🛡️ INTERNET <span>SEM CILADAS</span></div>

                        <h1>CERTIFICADO DE CONCLUSÃO</h1>
                        <p class="introducao">Certificamos que</p>

                        <!-- Nome informado pelo participante no site. -->
                        <div class="nome-participante">${nomeSeguro}</div>

                        <p class="descricao">
                            concluiu com êxito o minicurso
                            <strong>Internet sem Ciladas</strong>,
                            desenvolvido para promover a inclusão digital
                            e a segurança no uso da Internet.
                        </p>

                        <div class="informacoes">
                            <div><strong>APROVEITAMENTO</strong><br>${aproveitamento}%</div>
                            <div><strong>QUESTÕES CORRETAS</strong><br>${acertosAvaliacao} de ${perguntas.length}</div>
                            <div><strong>DATA DE EMISSÃO</strong><br>${dataEmissao}</div>
                        </div>

                        <div class="rodape-certificado">
                            <div class="grade-assinaturas">
                                <div class="assinatura">
                                    <span class="assinatura-manuscrita" aria-label="Assinatura representativa de Valdir Barboza Sales">Valdir Sales</span>
                                    <strong>Valdir Barboza Sales</strong>
                                    <span>Responsável pelo projeto</span>
                                </div>

                                <div class="assinatura">
                                    <span class="assinatura-manuscrita" aria-label="Assinatura representativa de Joselia de Paula Dias Sales">Joselia Sales</span>
                                    <strong>Joselia de Paula Dias Sales</strong>
                                    <span>Responsável pelo projeto</span>
                                </div>

                                <div class="assinatura">
                                    <canvas id="assinaturaParticipante" class="assinatura-participante" width="480" height="96" aria-label="Área opcional para o participante desenhar sua assinatura"></canvas>
                                    <div class="controles-assinatura" id="controlesAssinatura">
                                        <button type="button" id="limparAssinatura">Limpar</button>
                                        <button type="button" id="semAssinatura">Continuar sem assinar</button>
                                    </div>
                                    <strong>Participante</strong>
                                    <span id="statusAssinatura">Assinatura opcional — desenhe acima</span>
                                </div>
                            </div>

                            <!-- O QR Code será criado neste espaço. -->
                            <div class="area-qr">
                                <div id="qrcode" aria-label="QR Code com os dados do certificado"></div>
                                <span class="texto-qr">Escaneie para consultar os dados do certificado</span>
                                <span class="status-qr" id="statusQr">QR Code em preparação</span>
                            </div>
                        </div>

                        <div class="numero-certificado">
                            Identificação: ${numeroCertificado}
                        </div>
                    </main>

                    <button class="botao-imprimir" id="botaoImprimir" type="button">
                        Imprimir ou salvar certificado em PDF
                    </button>

                    <script>
                        // Recebo os dados preparados na página principal.
                        const dadosDoCertificado = ${dadosQREscapados};

                        // Preparo a área para o participante desenhar a própria assinatura, se desejar.
                        const telaAssinatura = document.getElementById("assinaturaParticipante");
                        const contextoAssinatura = telaAssinatura.getContext("2d");
                        const botaoLimparAssinatura = document.getElementById("limparAssinatura");
                        const botaoSemAssinatura = document.getElementById("semAssinatura");
                        const statusAssinatura = document.getElementById("statusAssinatura");
                        let desenhando = false;
                        let participanteAssinou = false;

                        contextoAssinatura.strokeStyle = "#17365d";
                        contextoAssinatura.lineWidth = 3;
                        contextoAssinatura.lineCap = "round";
                        contextoAssinatura.lineJoin = "round";

                        function posicaoDoToque(evento) {
                            const retangulo = telaAssinatura.getBoundingClientRect();
                            const toque = evento.touches ? evento.touches[0] : evento;
                            return {
                                x: (toque.clientX - retangulo.left) * (telaAssinatura.width / retangulo.width),
                                y: (toque.clientY - retangulo.top) * (telaAssinatura.height / retangulo.height)
                            };
                        }

                        function iniciarAssinatura(evento) {
                            evento.preventDefault();
                            desenhando = true;
                            const ponto = posicaoDoToque(evento);
                            contextoAssinatura.beginPath();
                            contextoAssinatura.moveTo(ponto.x, ponto.y);
                        }

                        function desenharAssinatura(evento) {
                            if (!desenhando) return;
                            evento.preventDefault();
                            const ponto = posicaoDoToque(evento);
                            contextoAssinatura.lineTo(ponto.x, ponto.y);
                            contextoAssinatura.stroke();
                            participanteAssinou = true;
                            statusAssinatura.textContent = "Assinatura do participante registrada";
                        }

                        function finalizarAssinatura() {
                            desenhando = false;
                        }

                        telaAssinatura.addEventListener("pointerdown", iniciarAssinatura);
                        telaAssinatura.addEventListener("pointermove", desenharAssinatura);
                        telaAssinatura.addEventListener("pointerup", finalizarAssinatura);
                        telaAssinatura.addEventListener("pointerleave", finalizarAssinatura);
                        telaAssinatura.addEventListener("pointercancel", finalizarAssinatura);

                        // Permito apagar o desenho e fazer uma nova assinatura.
                        botaoLimparAssinatura.addEventListener("click", function () {
                            contextoAssinatura.clearRect(0, 0, telaAssinatura.width, telaAssinatura.height);
                            participanteAssinou = false;
                            statusAssinatura.textContent = "Assinatura opcional — desenhe acima";
                        });

                        // O participante pode escolher explicitamente não assinar.
                        botaoSemAssinatura.addEventListener("click", function () {
                            contextoAssinatura.clearRect(0, 0, telaAssinatura.width, telaAssinatura.height);
                            participanteAssinou = false;
                            statusAssinatura.textContent = "Participante optou por não assinar";
                        });

                        // Só habilito a impressão depois de gerar o QR Code.
                        const botaoImprimir = document.getElementById("botaoImprimir");
                        botaoImprimir.disabled = true;
                        botaoImprimir.textContent = "Preparando certificado...";

                        function prepararCertificado() {
                            const statusQr = document.getElementById("statusQr");
                            const areaQr = document.getElementById("qrcode");

                            function gerarQrCode() {
                                if (typeof QRCode === "undefined") {
                                    if (statusQr) {
                                        statusQr.textContent = "Não foi possível gerar o QR Code";
                                        statusQr.style.color = "#b54747";
                                    }
                                    botaoImprimir.disabled = false;
                                    botaoImprimir.textContent = "Imprimir ou salvar em PDF";
                                    alert("Não foi possível carregar a biblioteca do QR Code. Confira sua conexão com a internet e atualize a página.");
                                    return;
                                }

                                areaQr.innerHTML = "";

                                // Gero o QR Code com os dados de identificação do certificado.
                                new QRCode(areaQr, {
                                    text: dadosDoCertificado,
                                    width: 104,
                                    height: 104,
                                    colorDark: "#17365d",
                                    colorLight: "#ffffff",
                                    correctLevel: QRCode.CorrectLevel.M
                                });

                                // Confirmo que a biblioteca desenhou a imagem ou o canvas.
                                setTimeout(function () {
                                    const qrRenderizado = areaQr.querySelector("canvas, img");
                                    if (!qrRenderizado) {
                                        if (statusQr) {
                                            statusQr.textContent = "Falha ao gerar o QR Code";
                                            statusQr.style.color = "#b54747";
                                        }
                                        botaoImprimir.disabled = false;
                                        botaoImprimir.textContent = "Imprimir ou salvar em PDF";
                                        alert("O QR Code não foi renderizado. Tente atualizar a página antes de imprimir.");
                                        return;
                                    }

                                    if (statusQr) {
                                        statusQr.textContent = "QR Code gerado";
                                    }
                                    botaoImprimir.disabled = false;
                                    botaoImprimir.textContent = "Imprimir ou salvar em PDF";
                                }, 350);
                            }

                            if (typeof QRCode !== "undefined") {
                                gerarQrCode();
                                return;
                            }

                            // Se o primeiro endereço da biblioteca falhar, tento um CDN alternativo.
                            const alternativa = document.createElement("script");
                            alternativa.src = "https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js";
                            alternativa.onload = gerarQrCode;
                            alternativa.onerror = gerarQrCode;
                            document.head.appendChild(alternativa);
                        }

                        // Se a biblioteca já carregou, preparo o certificado.
                        if (document.readyState === "complete") {
                            prepararCertificado();
                        } else {
                            window.addEventListener("load", prepararCertificado);
                        }

                        // Abro a janela de impressão somente quando o botão for clicado.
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


    // O formulário de opinião e as avaliações públicas são tratados
    // pelo arquivo avaliacoes-compartilhadas.js, conectado ao banco on-line.


    // =====================================================
    // 6. INICIALIZAÇÃO DA AVALIAÇÃO
    // =====================================================

    // Quando a página abre, mostro a primeira pergunta do minicurso.
    if (painelAvaliacao && perguntas.length > 0) {
        mostrarPergunta();
    }

});
