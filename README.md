<div align="center">

# 🛡️ INTERNET SEM CILADAS

### Minicurso gratuito de Inclusão Digital e Segurança na Internet

Aprenda. Teste. Proteja-se.

<img src="https://img.shields.io/badge/Projeto-Inclus%C3%A3o%20Digital-0A66C2?style=for-the-badge" alt="Inclusão Digital">
<img src="https://img.shields.io/badge/Status-Dispon%C3%ADvel-2EA44F?style=for-the-badge" alt="Projeto disponível">

</div>

---

## 🎯 Sobre o projeto

O **Internet sem Ciladas** é um projeto educacional desenvolvido para promover a inclusão digital e ensinar boas práticas de segurança na internet.

Por meio de videoaulas, desafios interativos e atividades práticas, os participantes aprendem a identificar golpes digitais, proteger suas contas e utilizar a tecnologia de maneira mais segura e consciente.

## 🎯 Objetivo

Oferecer conhecimentos práticos sobre segurança digital, contribuindo para que pessoas de diferentes idades desenvolvam autonomia e confiança na utilização da internet.

## 📚 Conteúdo do minicurso

| Aula | Conteúdo |
|:---:|---|
| 01 | 🌐 Internet sem Medo |
| 02 | 🔐 Senhas e Proteção de Contas |
| 03 | 🚨 Como Identificar Golpes na Internet |
| 04 | 📱 WhatsApp e Redes Sociais |
| 05 | 💳 Pix e Segurança Digital |

## ✨ Funcionalidades

- 🎥 Cinco videoaulas educativas.
- 🧩 Três desafios interativos.
- 📝 Avaliação final com 10 questões.
- 📊 Cálculo automático do resultado.
- 🏆 Emissão de certificado em PDF para participantes aprovados.
- 📱 Interface responsiva para computadores e celulares.
- ⭐ Formulário para avaliações e sugestões.
- ☁️ Compartilhamento de avaliações utilizando Supabase.
- 🗄️ Armazenamento das avaliações em banco de dados PostgreSQL.
- 🔄 Consulta e atualização das opiniões dos participantes.

**Critério de aprovação:** mínimo de 70% de aproveitamento na avaliação final.

O certificado contém um QR Code informativo com os dados do participante e do resultado. Ele não representa uma validação independente de autenticidade.

---

## 💻 Tecnologias e ferramentas

<div align="center">

### Linguagens de programação e desenvolvimento

<img src="https://skillicons.dev/icons?i=html,css,js" alt="HTML5, CSS3 e JavaScript">

### Banco de dados e ferramentas

<img src="https://skillicons.dev/icons?i=postgres,supabase,git,github,vscode" alt="PostgreSQL, Supabase, Git, GitHub e Visual Studio Code">

</div>

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura das páginas |
| CSS3 | Estilização e responsividade |
| JavaScript | Interatividade e funcionalidades |
| PostgreSQL | Banco de dados relacional |
| Supabase | Backend e integração com o banco de dados |
| YouTube | Hospedagem das videoaulas |
| Git | Controle de versão |
| GitHub | Hospedagem do código-fonte |
| Visual Studio Code | Ambiente de desenvolvimento |

## 🗄️ Banco de dados

O projeto utiliza **PostgreSQL por meio da plataforma Supabase** para armazenar e compartilhar as avaliações dos participantes.

A integração permite:

- Registrar novas avaliações.
- Consultar opiniões publicadas.
- Exibir a média das avaliações.
- Apresentar a quantidade de participações.
- Atualizar os resultados diretamente na página.

**Segurança:** a aplicação utiliza uma chave publicável do Supabase. A tabela deve permanecer com RLS habilitado e políticas de acesso adequadas. Nunca coloque chaves secretas ou `service_role` no código do navegador.

As avaliações e os nomes enviados podem ficar públicos. Os participantes devem evitar compartilhar informações pessoais ou confidenciais.

## 📁 Estrutura do projeto

```text
internet-sem-ciladas/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   ├── config.js
│   └── avaliacoes-compartilhadas.js
│
├── .gitignore
├── LEIA-ME.txt
└── LEIA-ME-SUPABASE.txt
```

## 🚀 Como executar o projeto

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Preserve a estrutura original de arquivos e diretórios.
4. Abra o arquivo `index.html` no navegador ou utilize a extensão Live Server.

Para utilizar as avaliações compartilhadas, mantenha a configuração do Supabase em `js/config.js` e as permissões adequadas na tabela do banco de dados.

## 🌐 Repositório

<div align="center">

<a href="https://github.com/ProgramandocomValdir/internet-sem-ciladas">
  <img src="https://img.shields.io/badge/GitHub-Internet%20sem%20Ciladas-181717?style=for-the-badge&logo=github&logoColor=white" alt="Acessar repositório">
</a>

</div>

## 👨‍💻 Desenvolvedores

**Valdir Barboza Sales**  
**Joselia de Paula Dias Sales**

Projeto educacional de inclusão digital e segurança na internet, desenvolvido como atividade extensionista acadêmica.

---

<div align="center">

### 💙 Nossa missão

Acreditamos que todos devem ter a oportunidade de aprender a utilizar a internet com segurança.

**🛡️ APRENDA. TESTE. PROTEJA-SE.**

*Internet sem Ciladas — conhecimento que protege!*

</div>
