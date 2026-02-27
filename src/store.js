export const initialStore = () => {
  return {
    people: [],
    planets: [],
    vehicles: [],
    favorites: []
  };
};

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case "set_people":
      return {
        ...store,
        people: action.payload
      };
    case "set_planets":
      return {
        ...store,
        planets: action.payload
      };
    case "set_vehicles":
      return {
        ...store,
        vehicles: action.payload
      };
    case "toggle_favorite": {
      const { uid, type, name } = action.payload;
      const exists = store.favorites.find(
        (fav) => fav.uid === uid && fav.type === type
      );
      return exists
        ? {
            ...store,
            favorites: store.favorites.filter(
              (fav) => !(fav.uid === uid && fav.type === type)
            )
          }
        : {
            ...store,
            favorites: [...store.favorites, { uid, type, name }]
          };
    }
    default:
      throw Error("Unknown action.");
  }
}
