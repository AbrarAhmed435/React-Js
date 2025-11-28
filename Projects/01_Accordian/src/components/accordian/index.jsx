import { useState } from "react";
import data from "./data";
import "./styles.css";

export default function Accordian() {
  const [selected, setSelected] = useState(null); // Single selection state
  const [enableMultiSelection, setEnableMultiSelection] = useState(false); // Toggle for multi-selection
  const [selectedItems, setSelectedItems] = useState(new Set()); // Set to track selected items for multi-selection

  // Toggle single selection
  function handleSingleSelection(getCurrentId) {
    setSelected(getCurrentId === selected ? null : getCurrentId); // Deselect if already selected
  }

  // Toggle multi selection
  function handleMultiSelection(getCurrentId) {
    const newSelectedItems = new Set(selectedItems); // Create a new Set from the current selected items

    if (newSelectedItems.has(getCurrentId)) {
      newSelectedItems.delete(getCurrentId); // Remove the item if it's already selected
    } else {
      newSelectedItems.add(getCurrentId); // Add the item if it's not selected
    }

    setSelectedItems(newSelectedItems); // Update the selected items Set
  }

  // Function to render the content based on selection mode
  const renderContent = (dataItem) => {
    if (enableMultiSelection) {
      return (
        selectedItems.has(dataItem.id) && (
          <div className="acc-content">{dataItem.answer}</div>
        )
      );
    } else {
      return (
        selected === dataItem.id && (
          <div className="acc-content">{dataItem.answer}</div>
        )
      );
    }
  };

  return (
    <div className="wrapper">
      <button onClick={() => setEnableMultiSelection(!enableMultiSelection)}>
        {enableMultiSelection ? (
          <p>Disable Multi Selection</p>
        ) : (
          <p>Enable Multi Selection</p>
        )}
      </button>
      <div className="accordian">
        {data && data.length > 0 ? (
          data.map((dataItem) => (
            <div className="item" key={dataItem.id}>
              <div
                className="title"
                onClick={() =>
                  enableMultiSelection
                    ? handleMultiSelection(dataItem.id)
                    : handleSingleSelection(dataItem.id)
                }
              >
                <h3>{dataItem.question}</h3>
                <span>
                  {selectedItems.has(dataItem.id) || selected === dataItem.id
                    ? "-"
                    : "+"}
                  {/*   {enableMultiSelection
                    ? selectedItems.has(dataItem.id)
                      ? "-"
                      : "+"
                    : "+"} */}
                </span>
              </div>
              {renderContent(dataItem)}
            </div>
          ))
        ) : (
          <div>No Data found</div>
        )}
      </div>
    </div>
  );
}
