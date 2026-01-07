import "./item-manager-app.css"
import { useState, useRef } from "react";

import deleteLogo from '../assets/delete.svg';
import stationaryLogo from '../assets/ink_pen.svg';
import kitchenwareLogo from "../assets/flatware.svg";
import applianceLogo from "../assets/electrical_services.svg";

function ItemManager () {

  /*
   * !!! IMPORTANT !!!
   * - You MUST use the given states and refs in your code.
   * - You MAY add additional state, refs, and variables if needed.
   */

  const [items, setItems] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  // You must use this ref for the item name input
  const itemName = useRef(null);

  // additional state (allowed)
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");

  //TODO: Your code goes here

  const getCategoryIcon = (cat) => {
    if (cat === "Stationary") return stationaryLogo;
    if (cat === "Kitchenware") return kitchenwareLogo;
    if (cat === "Appliance") return applianceLogo;
    return null;
  };

  const addItem = () => {
    const name = itemName.current.value.trim();

    if (name === "") {
      setErrorMsg("Item name must not be empty");
      return;
    }

    const duplicated = items.some(
      i => i.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicated) {
      setErrorMsg("Item must not be duplicated");
      return;
    }

    if (category === "") {
      setErrorMsg("Please select a category");
      return;
    }

    if (price < 0) {
      setErrorMsg("Price must not be less than 0");
      return;
    }

    const newItem = {
      id: items.length + 1,
      name,
      category,
      price
    };

    setItems([...items, newItem]);
    setErrorMsg("");

    itemName.current.value = "";
    setCategory("");
    setPrice("");
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  /*
   * !!! IMPORTANT !!!
   * - Implement your output based on the given sample layout.
   * - The id and className attributes below MUST be preserved.
   * - Your CSS MUST use the existing id and className selectors.
   */
  return (
    <>
      <div id="h1">
        Item Management
      </div>

      <div id="data-area">
        <table id="item-table" className="item-table">
          <thead>
            <tr>
              <th id="col-item-id">ID</th>
              <th id="col-item-name">Name</th>
              <th id="col-item-category">Category</th>
              <th id="col-item-price">Price</th>
              <th id="col-item-action">Action</th>
            </tr>
          </thead>

          <tbody>
            {items.map(item => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>
                  <img src={getCategoryIcon(item.category)} alt={item.category} />
                </td>
                <td>{item.price}</td>
                <td>
                  <img
                    src={deleteLogo}
                    alt="delete"
                    onClick={() => deleteItem(item.id)}
                  />
                </td>
              </tr>
            ))}

            

            {/* FORM ROW – LAST ROW */}
            <tr>
              <td></td>
              <td>
                <input type="text" ref={itemName} />
              </td>
              <td>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value=""></option>
                  <option value="Stationary">Stationary</option>
                  <option value="Kitchenware">Kitchenware</option>
                  <option value="Appliance">Appliance</option>
                </select>
              </td>
              <td>
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </td>
              <td>
                <button onClick={addItem}>Add Item</button>
              </td>
            </tr>

          </tbody>
        </table>
      </div>

      <div id="error-message">
        {errorMsg}
      </div>
    </>
  );
}

export default ItemManager;
