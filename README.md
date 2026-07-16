# EstacaHub — Layout do Workspace

Esta versão separa os dois contextos principais da aplicação:

- **Modo global:** portfólio de obras e perfil.
- **Workspace da obra:** módulos técnicos acessados depois que uma obra é aberta.

## Fluxo

1. Acesse a tela de obras em `/`.
2. Clique em **Abrir workspace** em qualquer cartão.
3. A aplicação abre `/workspace/:obraId/dados-da-obra`.
4. A sidebar passa a exibir os módulos da obra selecionada.

## Módulos do workspace

- Dados da Obra
- Sondagens
- Locação / Mapa
- Cadastro de Estacas
- Carga Admissível
- Resultados
- Relatórios

As telas possuem apenas o layout inicial e um estado vazio para implementação futura.

## Instalação

Substitua a pasta `src` do projeto atual pela pasta `src` deste pacote.

Na raiz do projeto, execute:

```bash
npm install
npm run dev
```
