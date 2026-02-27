import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import { getPeople, getPlanets, getVehicles } from "../services/api.js";

const BASE_IMG_URL =
  "https://raw.githubusercontent.com/tbone849/star-wars-guide/refs/heads/master/build/assets/img";

const getImageUrl = (type, uid) => {
  if (type === "people") {
    return `${BASE_IMG_URL}/characters/${uid}.jpg`;
  }

  return `${BASE_IMG_URL}/${type}/${uid}.jpg`;
};

export const Home = () => {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    getPeople()
      .then((data) => {
        dispatch({ type: "set_people", payload: data });
      })
      .catch((error) => console.log("error people", error));

    getPlanets()
      .then((data) => {
        dispatch({ type: "set_planets", payload: data });
      })
      .catch((error) => console.log("error planets", error));

    getVehicles()
      .then((data) => {
        dispatch({ type: "set_vehicles", payload: data });
      })
      .catch((error) => console.log("error vehicles", error));
  }, []);

  const handleFavorite = (item, type) => {
    dispatch({
      type: "toggle_favorite",
      payload: {
        uid: item.uid,
        type: type,
        name: item.name,
      },
    });
  };

  return (
    <div className="container mt-4">
      <h2 className="section-heading">Characters</h2>
      <div className="d-flex overflow-auto mb-5 cards-row">
        {store.people.map((item) => {
          const isFavorite = store.favorites.some(
            (fav) => fav.uid === item.uid && fav.type === "people"
          );
          return (
            <div
              className="card bg-dark text-light me-3"
              style={{ minWidth: "18rem" }}
              key={"people-" + item.uid}
            >
              <img
                src={getImageUrl("people", item.uid)}
                className="card-img-top"
                alt={item.name}
              />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text">Character from the Star Wars universe.</p>
                <div className="d-flex justify-content-between">
                  <Link
                    to={`/details/people/${item.uid}`}
                    className="btn btn-outline-primary"
                  >
                    View details
                  </Link>
                  <button
                    className={`btn ${
                      isFavorite ? "btn-warning" : "btn-outline-warning"
                    }`}
                    onClick={() => handleFavorite(item, "people")}
                  >
                    {isFavorite ? "Remove from favorites" : "Add to favorites"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <h2 className="section-heading">Planets</h2>
      <div className="d-flex overflow-auto mb-5 cards-row">
        {store.planets.map((item) => {
          const isFavorite = store.favorites.some(
            (fav) => fav.uid === item.uid && fav.type === "planets"
          );
          return (
            <div
              className="card bg-dark text-light me-3"
              style={{ minWidth: "18rem" }}
              key={"planet-" + item.uid}
            >
              <img
                src={getImageUrl("planets", item.uid)}
                className="card-img-top"
                alt={item.name}
              />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text">Planet from the Star Wars universe.</p>
                <div className="d-flex justify-content-between">
                  <Link
                    to={`/details/planets/${item.uid}`}
                    className="btn btn-outline-primary"
                  >
                    View details
                  </Link>
                  <button
                    className={`btn ${
                      isFavorite ? "btn-warning" : "btn-outline-warning"
                    }`}
                    onClick={() => handleFavorite(item, "planets")}
                  >
                    {isFavorite ? "Remove from favorites" : "Add to favorites"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <h2 className="section-heading">Vehicles</h2>
      <div className="d-flex overflow-auto mb-5 cards-row">
        {store.vehicles.map((item) => {
          const isFavorite = store.favorites.some(
            (fav) => fav.uid === item.uid && fav.type === "vehicles"
          );
          return (
            <div
              className="card bg-dark text-light me-3"
              style={{ minWidth: "18rem" }}
              key={"vehicle-" + item.uid}
            >
              <img
                src={getImageUrl("vehicles", item.uid)}
                className="card-img-top"
                alt={item.name}
              />
              <div className="card-body">
                <h5 className="card-title">{item.name}</h5>
                <p className="card-text">Iconic vehicle from the Star Wars saga.</p>
                <div className="d-flex justify-content-between">
                  <Link
                    to={`/details/vehicles/${item.uid}`}
                    className="btn btn-outline-primary"
                  >
                    View details
                  </Link>
                  <button
                    className={`btn ${
                      isFavorite ? "btn-warning" : "btn-outline-warning"
                    }`}
                    onClick={() => handleFavorite(item, "vehicles")}
                  >
                    {isFavorite ? "Remove from favorites" : "Add to favorites"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};