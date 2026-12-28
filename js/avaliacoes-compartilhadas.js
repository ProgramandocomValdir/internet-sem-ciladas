// Eu envio as avaliações para o banco on-line e mostro as opiniões públicas.
document.addEventListener("DOMContentLoaded", () => {
    const config = window.CONFIG_AVALIACOES || {};
    const formulario = document.querySelector("#formAvaliarCurso");
    const retorno = document.querySelector("#retornoAvaliacaoCurso");
    const lista = document.querySelector("#listaAvaliacoesPublicas");
    const status = document.querySelector("#statusAvaliacoesPublicas");
    const media = document.querySelector("#mediaAvaliacoes");
    const total = document.querySelector("#totalAvaliacoes");
    const botaoAtualizar = document.querySelector("#atualizarAvaliacoes");
    const urlValida = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(config.supabaseUrl || "");
    const chaveValida = !!config.supabaseAnonKey && !config.supabaseAnonKey.includes("COLE_AQUI");
    const conectado = urlValida && chaveValida;

    function mostrarStatus(mensagem, erro = false) {
        if (!status) return;
        status.textContent = mensagem;
        status.classList.toggle("erro", erro);
    }

    function estrelas(nota) {
        return "★".repeat(Number(nota)) + "☆".repeat(5 - Number(nota));
    }

    function dataFormatada(data) {
        const valor = new Date(data);
        return Number.isNaN(valor.getTime()) ? "Data não informada" : valor.toLocaleDateString("pt-BR");
    }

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

    function desenharAvaliacoes(avaliacoes) {
        if (!lista) return;
        lista.replaceChildren();
        total.textContent = String(avaliacoes.length);
        const mediaNota = avaliacoes.length
            ? avaliacoes.reduce((soma, item) => soma + Number(item.nota), 0) / avaliacoes.length
            : 0;
        media.textContent = avaliacoes.length ? `${mediaNota.toFixed(1).replace(".", ",")} / 5` : "—";

        if (!avaliacoes.length) {
            mostrarStatus("Ainda não há avaliações. Seja a primeira pessoa a compartilhar sua opinião!");
            return;
        }

        mostrarStatus(`${avaliacoes.length} avaliação(ões) compartilhada(s) com todos os visitantes.`);
        avaliacoes.forEach((item) => {
            const cartao = document.createElement("article");
            cartao.className = "opiniao-card";
            const topo = document.createElement("div");
            topo.className = "opiniao-topo";
            const nome = document.createElement("strong");
            nome.textContent = item.nome || "Participante";
            const data = document.createElement("time");
            data.textContent = dataFormatada(item.created_at);
            topo.append(nome, data);
            const nota = document.createElement("div");
            nota.className = "opiniao-estrelas";
            nota.textContent = estrelas(item.nota);
            nota.setAttribute("aria-label", `Nota ${item.nota} de 5`);
            cartao.append(topo, nota);
            if (item.comentario) {
                const comentario = document.createElement("p");
                comentario.textContent = item.comentario;
                cartao.append(comentario);
            }
            lista.append(cartao);
        });
    }

    async function carregarAvaliacoes() {
        if (!conectado) {
            mostrarStatus("Conexão pendente: configure a URL e a chave pública do Supabase no arquivo js/config.js.", true);
            return;
        }
        mostrarStatus("Carregando avaliações compartilhadas...");
        try {
            const dados = await requisicaoSupabase("avaliacoes_curso?select=id,nome,nota,comentario,created_at&order=created_at.desc&limit=100");
            desenharAvaliacoes(dados || []);
        } catch (erro) {
            console.error(erro);
            mostrarStatus("Não foi possível carregar as avaliações. Confira a configuração e as permissões do banco.", true);
        }
    }

    if (formulario) {
        formulario.addEventListener("submit", async (evento) => {
            evento.preventDefault();
            if (!conectado) {
                if (retorno) retorno.textContent = "Antes de receber avaliações, é necessário concluir a conexão com o banco on-line. Veja o arquivo LEIA-ME-SUPABASE.txt.";
                return;
            }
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
            const botao = formulario.querySelector('button[type="submit"]');
            if (botao) { botao.disabled = true; botao.textContent = "Enviando..."; }
            try {
                await requisicaoSupabase("avaliacoes_curso", {
                    method: "POST",
                    headers: { Prefer: "return=minimal" },
                    body: JSON.stringify({ nome: nome.slice(0, 80), nota: Number(selecionada.value), comentario: comentario.slice(0, 1000) })
                });
                formulario.reset();
                if (retorno) retorno.textContent = "Obrigado! Sua avaliação foi publicada para todos os visitantes.";
                await carregarAvaliacoes();
            } catch (erro) {
                console.error("Erro ao enviar avaliação:", erro);

                // Eu verifico se a avaliação chegou ao banco, mesmo sem confirmação.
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
                if (botao) { botao.disabled = false; botao.textContent = "Enviar avaliação"; }
            }
        });
    }
    botaoAtualizar?.addEventListener("click", carregarAvaliacoes);
    carregarAvaliacoes();
});
