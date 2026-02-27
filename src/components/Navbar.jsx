import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Navbar = () => {
  const { store, dispatch } = useGlobalReducer();

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link to="/">
          <span className="navbar-brand mb-0 h1">Star Wars Blog</span>
        </Link>

        <div className="ml-auto d-flex">
          <div className="dropdown">
            <button
              className="btn btn-warning dropdown-toggle"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Favorites ({store.favorites.length})
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              {store.favorites.length === 0 && (
                <li className="dropdown-item text-muted">No favorites yet</li>
              )}
              {store.favorites.map((fav) => (
                <li
                  key={fav.type + "-" + fav.uid}
                  className="dropdown-item d-flex justify-content-between align-items-center gap-2"
                >
                  <Link
                    className="text-decoration-none text-dark flex-grow-1"
                    to={`/details/${fav.type}/${fav.uid}`}
                  >
                    {fav.name}
                  </Link>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    onClick={() =>
                      dispatch({
                        type: "toggle_favorite",
                        payload: {
                          uid: fav.uid,
                          type: fav.type,
                          name: fav.name,
                        },
                      })
                    }
                  >
                    ×
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};