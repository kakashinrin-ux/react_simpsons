import axios from "axios";

// - Peticiones al API's
const API_URL = "https://thesimpsonsapi.com/api";
export const fetchCharacters = () => axios.get(`${API_URL}/characters`);
export const BASE_IMAGE_URL = "https://cdn.thesimpsonsapi.com/500";

// - En produccion no se recomienda hacer visibles las rutas o la API_KEY's
