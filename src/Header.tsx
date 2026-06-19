import { usePokemon } from "./usePokemon";

export default function Header() {
    const { state, dispatch } = usePokemon();

    const totalFavoritos = state.filter(p => p.favorito).length;

    return (
        <div>
            Favoritos: {totalFavoritos}
            {totalFavoritos > 0 && (
                <button onClick={() => dispatch({ type: "LIMPAR_FAVORITOS" })}>
                    Limpar favoritos
                </button>
            )}
        </div>
    );
}
