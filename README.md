# IMDB React App

Esta aplicação permite buscar filmes, visualizar detalhes e gerenciar uma lista de favoritos utilizando a API do TMDB. Desenvolvida com React + Vite.

## Funcionalidades

- Busca de filmes por nome
- Paginação dos resultados
- Visualização de detalhes completos do filme
- Adição/remoção de filmes aos favoritos
- Persistência dos favoritos no localStorage
- Indicadores de carregamento e tratamento de erros

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior recomendada)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

## Passo a passo para rodar localmente

### 1. Clone o repositório

```bash
git clone https://github.com/gabriel-piangers/MovieSelections.git
cd MovieSelections
```

### 2. Instale as dependências

```bash
npm install
# ou
yarn install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis (exemplo):

```properties
VITE_API_URL=https://api.themoviedb.org/3
VITE_API_TOKEN=SEU_TOKEN_TMDB
VITE_IMAGE_BASE_URL=https://image.tmdb.org/t/p/
```

> **Observação:**  
> Para obter o `VITE_API_TOKEN`, crie uma conta gratuita no [TMDB](https://www.themoviedb.org/) e gere um token de acesso.

### 4. Rode o projeto em modo desenvolvimento

```bash
npm run dev
# ou
yarn dev
```
