import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const AddCar = () => {
  let nav = useNavigate();

  let [car, setCar] = useState("");
  let [carModel, setCarModel] = useState("");
  let [carColor, setCarColor] = useState("");
  let [carModelYear, setCarModelYear] = useState("");
  let [carVin, setCarVin] = useState("");
  let [price, setPrice] = useState("");
  let [availability, setAvailability] = useState("true");

  function handleCar(e) {
    setCar(e.target.value);
  }

  function handleCarModel(e) {
    setCarModel(e.target.value);
  }

  function handleCarColor(e) {
    setCarColor(e.target.value);
  }

  function handleCarModelYear(e) {
    setCarModelYear(e.target.value);
  }

  function handleCarVin(e) {
    setCarVin(e.target.value);
  }

  function handlePrice(e) {
    setPrice(e.target.value);
  }

  function handleAvailability(e) {
    setAvailability(e.target.value);
  }

  function handleAddCar() {
    if (!car || !carModel || !carColor || !carModelYear || !carVin || !price) {
      alert("Please fill all fields");
      return;
    }

    let cars = JSON.parse(localStorage.getItem("cars")) || [];

    let newCar = {
      id: Date.now(),
      car: car,
      car_model: carModel,
      car_color: carColor,
      car_model_year: Number(carModelYear),
      car_vin: carVin,
      price: price,
      availability: availability === "true",
    };

    let updatedCars = [newCar, ...cars];

    localStorage.setItem("cars", JSON.stringify(updatedCars));

    alert("Car added successfully");

    setCar("");
    setCarModel("");
    setCarColor("");
    setCarModelYear("");
    setCarVin("");
    setPrice("");
    setAvailability("true");

    nav("/search");
  }

  return (
    <div className="d1">
      <h1>Add New Car</h1>

      <input
        type="text"
        placeholder="Enter Car Name"
        value={car}
        onChange={handleCar}
      />
      <br />

      <input
        type="text"
        placeholder="Enter Car Model"
        value={carModel}
        onChange={handleCarModel}
      />
      <br />

      <input
        type="text"
        placeholder="Enter Car Color"
        value={carColor}
        onChange={handleCarColor}
      />
      <br />

      <input
        type="number"
        placeholder="Enter Model Year"
        value={carModelYear}
        onChange={handleCarModelYear}
      />
      <br />

      <input
        type="text"
        placeholder="Enter Car VIN"
        value={carVin}
        onChange={handleCarVin}
      />
      <br />

      <input
        type="text"
        placeholder="Enter Price"
        value={price}
        onChange={handlePrice}
      />
      <br />

      <select value={availability} onChange={handleAvailability}>
        <option value="true">Available</option>
        <option value="false">Not Available</option>
      </select>
      <br />

      <button onClick={handleAddCar}>Add Car</button>
    </div>
  );
};

export default AddCar;