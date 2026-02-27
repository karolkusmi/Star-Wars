import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Demo = () => {
  const { store } = useGlobalReducer();

  return (
    <div className="container mt-4 text-light">
      <h2>Favorites</h2>
      <p className="text-secondary">This page shows the favorites list.</p>

      <ul className="list-group">
        {store.favorites.length === 0 && (
          <li className="list-group-item">You do not have favorites yet.</li>
        )}

        {store.favorites.map((fav) => (
          <li
            key={fav.type + "-" + fav.uid}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <span>
              {fav.name} ({fav.type})
            </span>
            <Link
              to={`/details/${fav.type}/${fav.uid}`}
              className="btn btn-sm btn-primary"
            >
              Go to details
            </Link>
          </li>
        ))}
      </ul>

      <Link to="/" className="btn btn-secondary mt-3">
        Back home
      </Link>
    </div>
  );
};
