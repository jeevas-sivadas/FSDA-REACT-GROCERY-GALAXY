import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchDataRequest } from "./actions";

const App = () => {
  const dispatch = useDispatch();
  const { loading, data, error } = useSelector((state) => state);

  const handleFetchData = () => {
    console.log("Button clicked! Dispatching FETCH_DATA_REQUEST..."); // Debugging log
    dispatch(fetchDataRequest());
  };

  return (
    <div>
      <h1>Fetch API Data using Redux Saga</h1>
      <button onClick={handleFetchData} disabled={loading}>
        {loading ? "Loading..." : "Fetch Data"}
      </button>
      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      <ul>
        {data.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default App;
