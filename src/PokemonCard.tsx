import type { PokemonInfo } from "./PokemonInfo";
import type { PokemonDetail } from "./PokemonDetail";
import UseFetch from "./UseFetch";
import UseLocalStorage from "./UseLocalStorage";

import "./pokemon-card.css";

export default function PokemonCard({ name, url, favorito, favoritar, verDetalhes, deletar }: PokemonInfo) {

    const [cachedDetail, saveCachedDetail] = UseLocalStorage<PokemonDetail | null>(`pokemon-${name}`, null);

    const { data, loading, error } = UseFetch<PokemonDetail>(cachedDetail ? null : url);

    const detail = cachedDetail ?? data;

    if (!cachedDetail && loading) return <div>Carregando {name}...</div>;
    if (error) return <div>Erro ao carregar {name}</div>;
    if (!detail) return null;

    if (data && !cachedDetail) saveCachedDetail(data);

    const artwork = detail.sprites.other["official-artwork"].front_default;
    const types = detail.types.map(t => t.type.name).join(" / ");
    const hp = detail.stats.find(s => s.stat.name === "hp")?.base_stat;

    return (
        <div className="pokemon-card">
            <img src={artwork} alt={name} width={96} />
            <p>#{detail.id} {name}</p>
            <p>{types}</p>
            <p>HP: {hp}</p>
            <p>{favorito ? "★ Favorito" : "☆"}</p>
            <button onClick={() => favoritar?.(name)}>{favorito ? "Desfavoritar" : "Favoritar"}</button><br/>
            <button onClick={() => verDetalhes?.(url)}>Ver detalhes</button><br/>
            {!favorito && (
                <button onClick={() => { saveCachedDetail(null); deletar?.(name); }}>Deletar</button>
            )}
        </div>
    );
}
