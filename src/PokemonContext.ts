import { createContext } from 'react';
import type { Dispatch } from 'react';
import type { PokemonInfo } from './PokemonInfo';
import type { PokemonAction } from './PokemonReducer';

export interface PokemonContextType {
    state: PokemonInfo[];
    dispatch: Dispatch<PokemonAction>;
    loadMore: () => void;
    hasMore: boolean;
    loadingMore: boolean;
    loadAll: () => void;
    loadingAll: boolean;
    remover: (pokemonName: string) => void;
    favoritar: (pokemonName: string) => void;
}

export const PokemonContext = createContext<PokemonContextType | null>(null);
