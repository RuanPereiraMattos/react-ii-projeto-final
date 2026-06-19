export interface PokemonApiEntry {
    readonly name: string;
    readonly url: string;
}

export interface PokemonResult {
    readonly count: number;
    readonly next: string | null;
    readonly previous: string | null;
    readonly results: PokemonApiEntry[];
}
