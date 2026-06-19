import './App.css'
import { PokemonProvider } from './PokemonProvider';
import Header from './Header';
import PokemonList from './PokemonList';

function App() {
    return (
        <PokemonProvider>
            <Header />
            <PokemonList />
        </PokemonProvider>
    )
}

export default App
