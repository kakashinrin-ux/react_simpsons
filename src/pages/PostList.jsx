import '../styles/styles.css'
import { Link } from 'react-router-dom';

// - Funcion para truncar los textos
function truncate(text, maxLength) {
  return text.length > maxLength
    ? text.slice(0, maxLength - 1) + '…'
    : text;
}

export const PostList = ({ response, image}) => {
  return (
    <>
      <div className="row col-12">
        {response.map((item) => (
          <div key={item.id} className="col-md-4 col-sm-6 mb-4">
            <div className="card post-card h-100">
              <div className="img-wrapper shadow-sm p-2 bg-white rounded">
                <img src={`${image}${item.portrait_path}`} alt={item.name} className="card-img-top" />
              </div>
              <div className="card-body d-flex flex-column">
                <h3>{item.name}</h3>
                <small className="text-muted">Frases:</small>
                <p>
                  {Array.isArray(item.phrases) && item.phrases.length > 0
                    ? truncate(item.phrases.join(', '), 100)
                    : 'Sin frases'}
                </p>
                <div className="mt-auto">
                  <Link to={`/detalle/${item.id}`} className="btn btn-primary w-100">Ver Detalles</Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};