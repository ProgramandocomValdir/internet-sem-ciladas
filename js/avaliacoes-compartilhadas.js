// Carrega as funções das avaliações depois que a página estiver pronta.
document.addEventListener("DOMContentLoaded", () => {

    // Configurações e elementos utilizados na seção de avaliações.
    const config = window.CONFIG_AVALIACOES || {};
    const formulario = document.querySelector("#formAvaliarCurso");
    const retorno = document.querySelector("#retornoAvaliacaoCurso");
    const lista = document.querySelector("#listaAvaliacoesPublicas");
    const status = document.querySelector("#statusAvaliacoesPublicas");
    const media = document.querySelector("#mediaAvaliacoes");
    const total = document.querySelector("#totalAvaliacoes");
    const botaoAtualizar = document.querySelector("#atualizarAvaliacoes");

    // Verifica se os dados de conexão com o Supabase foram configurados.
    const urlValida = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.supabaseUrl || "");
    const chaveValida = !!config.supabaseAnonKey && !config.supabaseAnonKey.includes("COLE_AQUI");
    const conectado = urlValida && chaveValida;

    // Exibe mensagens de informação ou erro na página.
    function mostrarStatus(mensagem, erro = false) {
        if (!status) return;

        status.textContent = mensagem;
        status.classList.toggle("erro", erro);
    }

    // Converte a nota numérica em estrelas.
    function estrelas(nota) {
        return "★".repeat(Number(nota)) + "☆".repeat(5 - Number(nota));
    }

    // Formata a data de acordo com o padrão brasileiro.
    function dataFormatada(data) {
        const valor = new Date(data);

        return Number.isNaN(valor.getTime())
            ? "Data não informada"
            : valor.toLocaleDateString("pt-BR");
    }

    // Realiza as solicitações necessárias ao banco de dados Supabase.
    async function requisicaoSupabase(caminho, opcoes = {}) {
        const resposta = await fetch(`${config.supabaseUrl}/rest/v1/${caminho}`, {
            ...opcoes,
            headers: {
                apikey: config.supabaseAnonKey,
                Authorization: `Bearer ${config.supabaseAnonKey}`,
                "Content-Type": "application/json",
                ...(opcoes.headers || {})
            }
        });

        if (!resposta.ok) {
            const detalhe = await resposta.text();
            throw new Error(`O banco retornou ${resposta.status}: ${detalhe}`);
        }

        if (resposta.status === 204) return null;

        return resposta.json();
    }

    // Organiza e apresenta as avaliações recebidas dos participantes.
    function desenharAvaliacoes(avaliacoes) {
        if (!lista) return;

        lista.replaceChildren();

        // Atualiza a quantidade de avaliações e calcula a média das notas.
        total.textContent = String(avaliacoes.length);

        const mediaNota = avaliacoes.length
            ? avaliacoes.reduce((soma, item) => soma + Number(item.nota), 0) / avaliacoes.length
            : 0;

        media.textContent = avaliacoes.length
            ? `${mediaNota.toFixed(1).replace(".", ",")} / 5`
            : "—";

        // Informa quando ainda não existem avaliações cadastradas.
        if (!avaliacoes.length) {
            mostrarStatus("Ainda não há avaliações. Seja a primeira pessoa a compartilhar sua opinião!");
            return;
        }

        mostrarStatus(`${avaliacoes.length} avaliação(ões) compartilhada(s) com todos os visitantes.`);

        // Percorre as avaliações e cria um cartão para cada participante.
        avaliacoes.forEach((item) => {
            const cartao = document.createElement("article");
            cartao.className = "opiniao-card";

            // Cabeçalho do cartão: apresenta somente o nome do participante.
            const topo = document.createElement("div");
            topo.className = "opiniao-topo";

            const nome = document.createElement("strong");
            nome.textContent = item.nome || "Participante";

            topo.append(nome);

            // Apresenta a nota recebida por meio de estrelas.
            const nota = document.createElement("div");
            nota.className = "opiniao-estrelas";
            nota.textContent = estrelas(item.nota);
            nota.setAttribute("aria-label", `Nota ${item.nota} de 5`);

            cartao.append(topo, nota);

            // Mostra o comentário escrito pelo participante.
            if (item.comentario) {
                const comentario = document.createElement("p");
                comentario.textContent = item.comentario;

                cartao.append(comentario);
            }

            // Apresenta a data e o horário em que a avaliação foi enviada.
            if (item.created_at) {
                const dataHora = document.createElement("small");
                dataHora.className = "opiniao-data-hora";
                dataHora.dateTime = item.created_at;

                const instante = new Date(item.created_at);

                dataHora.textContent = Number.isNaN(instante.getTime())
                    ? "Data e horário não disponíveis"
                    : `Enviada em: ${instante.toLocaleString("pt-BR", {
                        timeZone: "America/Sao_Paulo",
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                    })}`;

                cartao.append(dataHora);
            }

            // Adiciona o cartão completo à lista de avaliações.
            lista.append(cartao);
        });
    }

    // Busca as avaliações armazenadas no banco de dados.
    async function carregarAvaliacoes() {
        if (!conectado) {
            mostrarStatus("Conexão pendente: configure a URL e a chave pública do Supabase no arquivo js/config.js.", true);
            return;
        }

        mostrarStatus("Carregando avaliações compartilhadas...");

        try {
            const dados = await requisicaoSupabase(
                "avaliacoes_curso?select=id,nome,nota,comentario,created_at&order=created_at.desc&limit=100"
            );

            desenharAvaliacoes(dados || []);

        } catch (erro) {
            console.error(erro);

            mostrarStatus("Não foi possível carregar as avaliações. Confira a configuração e as permissões do banco.", true);
        }
    }

    // Configura o formulário para receber novas avaliações.
    if (formulario) {
        formulario.addEventListener("submit", async (evento) => {
            evento.preventDefault();

            if (!conectado) {
                if (retorno) {
                    retorno.textContent = "Antes de receber avaliações, é necessário concluir a conexão com o banco on-line. Veja o arquivo LEIA-ME-SUPABASE.txt.";
                }
                return;
            }

            // Recolhe os dados preenchidos pelo participante.
            const nome = document.querySelector("#nomeAvaliacaoCurso")?.value.trim() || "Participante";
            const comentario = document.querySelector("#comentarioAvaliacaoCurso")?.value.trim() || "";
            const selecionada = document.querySelector('input[name="notaCurso"]:checked');

            if (!selecionada) {
                if (retorno) retorno.textContent = "Selecione uma nota antes de enviar.";
                return;
            }

            if (!comentario) {
                if (retorno) retorno.textContent = "Escreva uma opinião ou sugestão antes de enviar.";
                return;
            }

            // Desativa o botão temporariamente durante o envio.
            const botao = formulario.querySelector('button[type="submit"]');

            if (botao) {
                botao.disabled = true;
                botao.textContent = "Enviando...";
            }

            try {
                // Envia os dados da avaliação para o Supabase.
                await requisicaoSupabase("avaliacoes_curso", {
                    method: "POST",
                    headers: { Prefer: "return=minimal" },
                    body: JSON.stringify({
                        nome: nome.slice(0, 80),
                        nota: Number(selecionada.value),
                        comentario: comentario.slice(0, 1000)
                    })
                });

                formulario.reset();

                if (retorno) {
                    retorno.textContent = "Obrigado! Sua avaliação foi publicada para todos os visitantes.";
                }

                // Atualiza a lista depois que a avaliação é enviada.
                await carregarAvaliacoes();

            } catch (erro) {
                console.error("Erro ao enviar avaliação:", erro);

                // Confere se a avaliação chegou ao banco, mesmo sem confirmação do envio.
                try {
                    const verificacao = await requisicaoSupabase(
                        "avaliacoes_curso?select=id,nome,nota,comentario,created_at&order=created_at.desc&limit=10"
                    );

                    const encontrada = verificacao.some((item) => {
                        const dataCriacao = new Date(item.created_at);
                        const recente = Date.now() - dataCriacao.getTime() < 120000;

                        return (
                            recente &&
                            item.nome === nome.slice(0, 80) &&
                            Number(item.nota) === Number(selecionada.value) &&
                            item.comentario === comentario.slice(0, 1000)
                        );
                    });

                    if (encontrada) {
                        if (retorno) {
                            retorno.textContent = "Obrigado! Sua avaliação foi publicada para todos os visitantes.";
                        }

                        formulario.reset();
                        await carregarAvaliacoes();

                    } else {
                        if (retorno) {
                            retorno.textContent = "Não foi possível confirmar o envio. Verifique sua conexão e tente novamente.";
                        }
                    }

                } catch (erroVerificacao) {
                    console.error("Erro ao verificar a avaliação:", erroVerificacao);

                    if (retorno) {
                        retorno.textContent = "Não foi possível confirmar o envio. Atualize a página e confira se sua avaliação aparece.";
                    }
                }

            } finally {
                // Reativa o botão quando o processo termina.
                if (botao) {
                    botao.disabled = false;
                    botao.textContent = "Enviar avaliação";
                }
            }
        });
    }

    // Permite atualizar manualmente a lista de avaliações.
    botaoAtualizar?.addEventListener("click", carregarAvaliacoes);

    // Carrega as avaliações automaticamente ao abrir a página.
    carregarAvaliacoes();
});