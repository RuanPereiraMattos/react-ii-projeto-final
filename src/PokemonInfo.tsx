export interface PokemonInfo {
    name: string;
    readonly url: string;
    favorito: boolean;
    favoritar?: (pokemonName: string) => void;
    verDetalhes?: (pokemonURL: string) => void;
    deletar?: (pokemonName: string) => void;
}