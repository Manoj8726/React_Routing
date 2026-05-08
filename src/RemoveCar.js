import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const RemoveCar = () => {
  let nav = useNavigate();

  let [id, setId] = useState("");

  function handleId(e) {
    setId(e.target.value);
  }

  function handleRemoveCar() {
    if (!id) {
      alert("Please enter car id");
      return;
    }

    let cars = JSON.parse(localStorage.getItem("cars")) || [];

    let exists = cars.find((c) => c.id === Number(id));

    if (!exists) {
      alert("Car not found");
      return;
    }

    let updatedCars = cars.filter((c) => c.id !== Number(id));

    localStorage.setItem("cars", JSON.stringify(updatedCars));

    alert("Car removed successfully");

    setId("");

    nav("/search");
  }

  return (
    <div className="d1">
      <h1>Remove Car</h1>

      <input
        type="number"
        placeholder="Enter Car ID"
        value={id}
        onChange={handleId}
      />
      <br />

      <button onClick={handleRemoveCar}>Remove Car</button>
    </div>
  );
};

export default RemoveCar;