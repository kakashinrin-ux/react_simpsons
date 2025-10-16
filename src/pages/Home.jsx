import { useEffect, useState } from "react";
import { fetchCharacters, BASE_IMAGE_URL  } from "../services/Api";
import { PostList } from "./PostList";
import Pagination from "../components/Pagination";

const POSTS_PER_PAGE = 9;

export const Home = () => {
  
  const [allCharacters, setAllCharacters] = useState([]);
  // - Para filtrado
  const [searchCharacter, setSearchCharacter] = useState("");
  // - Para paginacion
  const [currentPage, setCurrentPage] = useState(1); 


  useEffect(()=>{
    const loadData = async ()=>{
      const postCharacters = await fetchCharacters();
      setAllCharacters(postCharacters.data.results);
    };
    loadData();
  }, []);

// - Reiniciar página al cambiar filtro
  useEffect(() => {
    setCurrentPage(1);
  }, [searchCharacter]);

  // - Para filtrar
  const filtered = allCharacters.filter(post => {    // Variable que guarda los posts filtrados.
    if (!searchCharacter) return true; // ✅ Mostrar todos si no hay término de búsqueda
    const search = searchCharacter.toLowerCase();
    const name = post.name?.toLowerCase() || "";
    const phrase = post.phrases || [];

    // Verificar si alguna ocupación incluye el término
    const phrasesMatches = Array.isArray(phrase)
      ? phrase.some((occ) => occ.toLowerCase().includes(search))
      : false;

    return name.includes(search) || phrasesMatches;
  });

  // Lógica de paginación
  const totalPages = Math.ceil(filtered.length / POSTS_PER_PAGE);   // Variable que calcula el numero total de paginas
  const currentPosts = filtered.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);    // Corta de cierta cantidad filtered.slice(inicio, fin)

  return (
    <div>
      <div>
          <label htmlFor="searchInput" className="form-label">Buscar por personaje o frase</label>
          <input type="text" id="searchInput" className="form-control" placeholder="Ej: Homer o Donuts" value={searchCharacter} onChange={(e) => setSearchCharacter(e.target.value)}/>
      </div>
      {/* Resultados */}
      {filtered.length === 0 ? (
        <p className="mt-2">No se encontraron resultados para "{searchCharacter}".</p>
      ) : (
      <>
        <PostList response={currentPosts} image={BASE_IMAGE_URL} />
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage}/>
      </>
      )}
    </div>
  )
}


// - FUNCIONA PERO HAY QUE IGUALAR SUS TAMAÑOS DE LOS DIV's