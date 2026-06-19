# Pokédex — React II Projeto Final

Projeto final do módulo **React II** do curso de desenvolvimento front-end da **Ada Tech**.

Aplicação web que consome a [PokéAPI](https://pokeapi.co/) para exibir, filtrar e gerenciar uma lista de pokémons com persistência local.

---

## Funcionalidades

- **Listagem de pokémons** com dados buscados da PokéAPI (nome, tipo, HP e artwork oficial)
- **Paginação** com botão "Carregar mais" (uma página por vez) e "Carregar Tudo" (todas as páginas de uma vez)
- **Favoritar / Desfavoritar** pokémons individualmente
- **Limpar favoritos** com um clique no cabeçalho
- **Deletar** pokémons da lista (apenas os não favoritados)
- **Cache com localStorage** — lista de pokémons e dados individuais são persistidos, evitando refetches desnecessários ao recarregar a página

---

## Conceitos aplicados

| Conceito | Onde |
|---|---|
| `useState` | Controle de URL de paginação, loading state |
| `useEffect` | Sincronização de dados da API com o reducer e persistência |
| `useReducer` | Gerenciamento centralizado do estado da lista (`ADICIONAR`, `REMOVER`, `FAVORITAR`, `DESFAVORITAR`, `LIMPAR_FAVORITOS`) |
| `useContext` + `createContext` | Distribuição do estado global sem prop drilling |
| `useRef` | Pulo do primeiro render para evitar reescrita desnecessária no localStorage |
| Custom Hooks | `usePokemon`, `UseFetch`, `UseLocalStorage` |
| TypeScript | Interfaces e tipos para toda a camada de dados da API |

---

## Estrutura do projeto

```
src/
├── App.tsx                  # Componente raiz
├── PokemonContext.ts         # Contexto e tipo do contexto
├── PokemonProvider.tsx       # Provider: estado global, paginação, persistência
├── PokemonReducer.tsx        # Reducer com todas as actions
├── PokemonInfo.tsx           # Interface base do pokémon
├── PokemonResult.tsx         # Tipo da resposta de listagem da API
├── PokemonDetail.ts          # Tipo completo da resposta de detalhe da API
├── usePokemon.tsx            # Hook de acesso ao contexto
├── UseFetch.tsx              # Hook genérico de fetch com cache por URL
├── UseLocalStorage.tsx       # Hook genérico de persistência no localStorage
├── Header.tsx                # Cabeçalho com contagem e limpeza de favoritos
├── PokemonList.tsx           # Lista paginada de cards
└── PokemonCard.tsx           # Card individual com cache de detalhe
```

---

## Como rodar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`

---

## Tecnologias

- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [PokéAPI](https://pokeapi.co/)
