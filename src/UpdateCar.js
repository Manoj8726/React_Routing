import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const UpdateCar = () => {
  let nav = useNavigate();

  let [id, setId] = useState("");
  let [car, setCar] = useState("");
  let [carModel, setCarModel] = useState("");
  let [carColor, setCarColor] = useState("");
  let [price, setPrice] = useState("");

  function handleId(e) {
    setId(e.target.value);
  }

  function handleCar(e) {
    setCar(e.target.value);
  }

  function handleCarModel(e) {
    setCarModel(e.target.value);
  }

  function handleCarColor(e) {
    setCarColor(e.target.value);
  }

  function handlePrice(e) {
    setPrice(e.target.value);
  }

  function handleUpdateCar() {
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

    let updatedCars = cars.map((c) => {
      if (c.id === Number(id)) {
        return {
          ...c,
          car: car || c.car,
          car_model: carModel || c.car_model,
          car_color: carColor || c.car_color,
          price: price || c.price,
        };
      } else {
        return c;
      }
    });

    localStorage.setItem("cars", JSON.stringify(updatedCars));

    alert("Car updated successfully");

    setId("");
    setCar("");
    setCarModel("");
    setCarColor("");
    setPrice("");

    nav("/search");
  }

  return (
    <div className="d1">
      <h1>Update Car</h1>

      <input
        type="number"
        placeholder="Enter Car ID"
        value={id}
        onChange={handleId}
      />
      <br />

      <input
        type="text"
        placeholder="Enter New Car Name"
        value={car}
        onChange={handleCar}
      />
      <br />

      <input
        type="text"
        placeholder="Enter New Car Model"
        value={carModel}
        onChange={handleCarModel}
      />
      <br />

      <input
        type="text"
        placeholder="Enter New Car Color"
        value={carColor}
        onChange={handleCarColor}
      />
      <br />

      <input
        type="text"
        placeholder="Enter New Price"
        value={price}
        onChange={handlePrice}
      />
      <br />

      <button onClick={handleUpdateCar}>Update Car</button>
    </div>
  );
};

export default UpdateCar;