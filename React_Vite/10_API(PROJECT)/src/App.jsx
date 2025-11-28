import { useEffect, useState } from "react";
import apiRequest from "./apiRequest";
import AddItems from "./AddItems";

function App() {
  const API_URL = "http://localhost:3500/items";

  const [items, setItems] = useState([]);

  const [fetchError, setFetchError] = useState(null);

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok)
          throw Error("Error:Did not received expected Data...");

        const listItems = await response.json();
        console.log(listItems);
        setItems(listItems);
      } catch (err) {
        setFetchError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    setTimeout(() => {
      (async () => await fetchItems())();
    }, 600);
  }, []);

  const handleCheck = async (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
    const newChecked = !items.find((item) => item.id === id).checked;
    const updateOptions = {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ checked: newChecked }),
    };
    const reqUrl = `${API_URL}/${id}`;
    const result = await apiRequest(reqUrl, updateOptions);
    if (result) setFetchError(result);
  };

  const handleDelete = async (id) => {
    setItems(items.filter((item) => item.id != id));

    const deleteOptions = {
      method: "DELETE",
    };

    const reqUrl = `${API_URL}/${id}`;
    const result = await apiRequest(reqUrl, deleteOptions);
    if (result) setFetchError(result);
  };

  return (
    <div>
      <main>
        {isLoading && <p>Loading...</p>}
        {!isLoading && fetchError && (
          <p style={{ color: "red" }}> {fetchError}</p>
        )}
        {!isLoading && !fetchError && items.length === 0 && (
          <p>No items found</p>
        )}
        {!isLoading &&
          !fetchError &&
          items.length > 0 &&
          items.map((item) => (
            <div key={item.id}>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => handleCheck(item.id)}
              />
              <span
                onDoubleClick={() => handleCheck(item.id)}
                style={item.checked ? { textDecoration: "line-through" } : null}
              >
                {item.name}
              </span>
              <button onClick={() => handleDelete(item.id)}>Delete</button>
            </div>
          ))}
      </main>
      <AddItems items={items} setItems={setItems} />
    </div>
  );
}

export default App;
