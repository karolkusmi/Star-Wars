import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPerson, getPlanet, getVehicle } from "../services/api.js";

const BASE_IMG_URL =
  "https://raw.githubusercontent.com/tbone849/star-wars-guide/refs/heads/master/build/assets/img";

const getImageUrl = (type, uid) => {
  if (type === "people") {
    return `${BASE_IMG_URL}/characters/${uid}.jpg`;
  }
  return `${BASE_IMG_URL}/${type}/${uid}.jpg`;
};

export const Single = () => {
  const { type, uid } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    if (type === "people") {
      getPerson(uid)
        .then((data) => setItem(data))
        .catch((error) => console.log(error));
    } else if (type === "planets") {
      getPlanet(uid)
        .then((data) => setItem(data))
        .catch((error) => console.log(error));
    } else if (type === "vehicles") {
      getVehicle(uid)
        .then((data) => setItem(data))
        .catch((error) => console.log(error));
    }
  }, [type, uid]);

  if (!item) {
    return (
      <div className="container text-center mt-5">
        <p>Loading details...</p>
      </div>
    );
  }

  const props = item.properties || {};

  return (
    <div className="container mt-5 text-light">
      <div className="row g-4 align-items-stretch">
        <div className="col-md-6 d-flex justify-content-center">
          <img
            src={getImageUrl(type, uid)}
            className="img-fluid rounded shadow-lg"
            alt={props.name}
          />
        </div>
        <div className="col-md-6">
          <div className="detail-panel h-100 d-flex flex-column">
            <h1>{props.name}</h1>
            <div className="detail-divider" />
            <p className="text-secondary mb-4">{item.description}</p>

            {type === "people" && (
              <ul className="list-group list-group-flush bg-transparent flex-grow-1">
                <li className="list-group-item bg-transparent text-light">
                  <strong>Height:</strong> {props.height}
                </li>
                <li className="list-group-item bg-transparent text-light">
                  <strong>Gender:</strong> {props.gender}
                </li>
                <li className="list-group-item bg-transparent text-light">
                  <strong>Birth year:</strong> {props.birth_year}
                </li>
              </ul>
            )}

            {type === "planets" && (
              <ul className="list-group list-group-flush bg-transparent flex-grow-1">
                <li className="list-group-item bg-transparent text-light">
                  <strong>Climate:</strong> {props.climate}
                </li>
                <li className="list-group-item bg-transparent text-light">
                  <strong>Population:</strong> {props.population}
                </li>
                <li className="list-group-item bg-transparent text-light">
                  <strong>Terrain:</strong> {props.terrain}
                </li>
              </ul>
            )}

            {type === "vehicles" && (
              <ul className="list-group list-group-flush bg-transparent flex-grow-1">
                <li className="list-group-item bg-transparent text-light">
                  <strong>Model:</strong> {props.model}
                </li>
                <li className="list-group-item bg-transparent text-light">
                  <strong>Manufacturer:</strong> {props.manufacturer}
                </li>
                <li className="list-group-item bg-transparent text-light">
                  <strong>Crew:</strong> {props.crew}
                </li>
              </ul>
            )}

            <Link to="/" className="btn btn-primary mt-4 align-self-start">
              Back home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
