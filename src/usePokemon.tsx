import { useContext } from "react";
import { PokemonContext } from "./PokemonContext";
import type { PokemonContextType } from "./PokemonContext";

export function usePokemon(): PokemonContextType {
    const context = useContext(PokemonContext);
    if (!context) throw new Error("usePokemon deve ser usado dentro de um PokemonProvider");
    return context;
}
