// Recurso nomeado genérico — aparece em abilities, moves, types, stats, species, etc.
export interface NamedResource {
    readonly name: string;
    readonly url: string;
}

// ── Abilities ──────────────────────────────────────────────────────────────────

export interface PokemonAbility {
    readonly ability: NamedResource;
    readonly is_hidden: boolean;
    readonly slot: number;
}

// ── Moves ──────────────────────────────────────────────────────────────────────

interface MoveVersionDetail {
    readonly level_learned_at: number;
    readonly move_learn_method: NamedResource;
    readonly version_group: NamedResource;
}

export interface PokemonMove {
    readonly move: NamedResource;
    readonly version_group_details: MoveVersionDetail[];
}

// ── Stats ──────────────────────────────────────────────────────────────────────

export interface PokemonStat {
    readonly base_stat: number;
    readonly effort: number;
    readonly stat: NamedResource;
}

// ── Types ──────────────────────────────────────────────────────────────────────

export interface PokemonType {
    readonly slot: number;
    readonly type: NamedResource;
}

// ── Sprites ────────────────────────────────────────────────────────────────────

interface SpriteSet {
    readonly front_default: string | null;
    readonly front_shiny: string | null;
    readonly front_female: string | null;
    readonly front_shiny_female: string | null;
    readonly back_default: string | null;
    readonly back_shiny: string | null;
    readonly back_female: string | null;
    readonly back_shiny_female: string | null;
}

interface OfficialArtwork {
    readonly front_default: string;
    readonly front_shiny: string;
}

interface DreamWorld {
    readonly front_default: string | null;
    readonly front_female: string | null;
}

interface HomeSprites {
    readonly front_default: string | null;
    readonly front_shiny: string | null;
    readonly front_female: string | null;
    readonly front_shiny_female: string | null;
}

export interface PokemonSprites extends SpriteSet {
    readonly other: {
        readonly dream_world: DreamWorld;
        readonly home: HomeSprites;
        readonly "official-artwork": OfficialArtwork;
    };
}

// ── Raiz do detalhe do Pokémon ─────────────────────────────────────────────────

export interface PokemonDetail {
    readonly id: number;
    readonly name: string;
    readonly base_experience: number;
    readonly height: number;     // em decímetros (divide por 10 → metros)
    readonly weight: number;     // em hectogramas (divide por 10 → kg)
    readonly is_default: boolean;
    readonly order: number;
    readonly species: NamedResource;
    readonly abilities: PokemonAbility[];
    readonly moves: PokemonMove[];
    readonly stats: PokemonStat[];
    readonly types: PokemonType[];
    readonly sprites: PokemonSprites;
    readonly cries: {
        readonly latest: string;
        readonly legacy: string;
    };
    readonly forms: NamedResource[];
    readonly held_items: {
        readonly item: NamedResource;
        readonly version_details: { readonly rarity: number; readonly version: NamedResource }[];
    }[];
    readonly location_area_encounters: string;
}
