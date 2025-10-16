import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from 'react-router-dom';

export const DetailPost = () => {
  const { id } = useParams();
  const [personaje, setPersonaje] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    // - Simula un fetch (puede ser a una API o a datos locales)
    fetch(`https://thesimpsonsapi.com/api/characters/${id}`)
      .then(res => res.json())
      .then(data => {
        setPersonaje(data);
        //console.log("Esto es data "+data.name)
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Cargando...</p>;
  if (!personaje) return <p>No se encontró el personaje.</p>;

  return (
    <div className="mt-2">
      <div className="d-flex justify-content-end">
        <Link className="btn btn-outline-primary mb-2" to="/">← Atrás</Link>
      </div>
      <div className="card shadow-sm border-primary">
        <div className="card-body d-flex">
          {/* Avatar grande */}
          <div>
            <img src={`https://cdn.thesimpsonsapi.com/500${personaje.portrait_path}`}
              alt={personaje.name}
              className="rounded-circle bg-primary d-flex justify-content-center align-items-center me-4"
              style={{ width: '128px', height: '128px', fontSize: '2rem' }}
            />
            {/* <i className="bi bi-person-circle"></i> */}
          </div>

          {/* Contenido principal */}
          <div className="w-100">
            <h2 className="card-title">{personaje.name}</h2>
            <small className="text-muted">Publicado hace 1 año</small>
            <div className="row">
              <div className="col-12 col-md-12">
                <small className="text-muted"><b>Ocupación</b>: {personaje.occupation}</small>
              </div>
              <div className="col-3 col-12 col-sm-6 col-md-4">
                <small className="text-muted"><b>Género</b>: {personaje.gender}</small>
              </div>
              <div className="col-3 col-12 col-sm-6 col-md-4">
                <small className="text-muted"><b>Edad</b>: {personaje.age === null ? "No especificado" : personaje.age+" años"}</small>
              </div>
            </div>
            <br />

            <p className="card-text">
              <b>Frases</b>
              <br />
              {personaje.phrases}
            </p> 
                          
            {/* Reactions */}
            <div className="mt-auto">
              <div className="d-flex  gap-4 justify-content-center">
                <div className="col-3"><i className="bi bi-chat me-1 "></i>{Math.floor(Math.random() * 100) + 1}</div>
                <div className="col-3"><i className="bi bi-arrow-repeat me-1 "></i> {Math.floor(Math.random() * 100) + 1}</div>
                <div className="col-3"><i className="bi bi-heart me-1 "></i> {Math.floor(Math.random() * 100) + 1}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
