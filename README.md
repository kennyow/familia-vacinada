# Familia Vacinada - prototipo independente

Prototipo navegavel em HTML, CSS e JavaScript. Nao depende do Lovable, de creditos, de bibliotecas externas ou de uma conta online. O menu cobre os oito modulos descritos no roteiro.

## Como visualizar

1. Extraia a pasta, se estiver usando o arquivo ZIP.
2. Abra `index.html` em um navegador atualizado.
3. Use os cartoes da tela inicial e a navegacao inferior para explorar as telas. "Outros recursos" abre Jogos e Ajuda; dentro de Jogos, ha uma sequencia visual de preparacao para visitas.

## Publicacao automatica no GitHub Pages

O workflow em `.github/workflows/deploy.yml` publica o site quando um commit chega a branch `main` e tambem permite iniciar a publicacao manualmente pela aba Actions.

1. Crie um repositorio publico chamado `familia-vacinada`.
2. Envie os arquivos deste projeto para a branch `main`.
3. No repositorio, abra Settings > Pages e escolha `GitHub Actions` como fonte de publicacao.
4. Aguarde a primeira execucao do workflow. Depois, novas alteracoes enviadas para `main` atualizam a pagina automaticamente.

Em uma conta GitHub Free, o GitHub Pages exige que o repositorio seja publico. A pagina publicada fica acessivel a qualquer pessoa, mesmo quando a origem do codigo e privada em planos que permitem essa configuracao.

## Conteudo demonstrativo

Perfis, registros de vacinacao e pontos do mapa sao exemplos visuais. O prototipo nao salva dados, nao usa localizacao real e nao substitui a caderneta oficial nem orientacao de profissionais de saude. O conteudo de saude precisa de validacao antes de qualquer uso real.

## Arquivos

- `index.html`: estrutura e tela inicial.
- `styles.css`: layout responsivo e identidade visual.
- `app.js`: navegacao e conteudo demonstrativo.
- `assets/logo.svg`: versao vetorial em tons de verde do simbolo com figuras conectadas.
- `assets/favicon.svg`: icone do navegador.
