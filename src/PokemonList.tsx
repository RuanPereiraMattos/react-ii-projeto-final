import PokemonCard from "./PokemonCard";
import { usePokemon } from "./usePokemon";

import "./pokemon-list.css";

export default function PokemonList() {
    const { state, loadMore, hasMore, loadingMore, loadAll, loadingAll, remover, favoritar } = usePokemon();

    return (
        <>
            <div className="pokemon-list">
                {state.map(({ name, url, favorito }) => (
                    <PokemonCard
                        key={url}
                        name={name}
                        url={url}
                        favorito={favorito}
                        favoritar={favoritar}
                        verDetalhes={(u) => console.log(u)}
                        deletar={remover}
                    />
                ))}
            </div>
            <div className="buttons-mais">
                {hasMore && (
                    <div className="btn-mais">
                        <button onClick={loadMore} disabled={loadingMore}>
                            {loadingMore ? "Carregando..." : "Carregar mais"}
                        </button>
                    </div>
                )}
                {hasMore && (
                    <div className="btn-mais">
                        <button onClick={loadAll} disabled={loadingAll}>
                            {loadingAll ? "Carregando..." : "Carregar Tudo"}
                        </button>
                    </div>
                )}
            </div>
        </>
    );
}
