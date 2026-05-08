import { useEffect, useState } from "react";
import "./App.css";

const SearchCar = () => {
  let [cars, setCars] = useState([]);
  let [search, setSearch] = useState("");

  function handleSearch(e) {
    setSearch(e.target.value);
  }

  useEffect(() => {
    let savedCars = JSON.parse(localStorage.getItem("cars")) || [];
    setCars(savedCars);
  }, []);

  let filteredCars = cars.filter((c) =>
    c.car.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="search-page">
      <h1>Search Cars</h1>

      <input
        className="search"
        type="text"
        placeholder="Search by car name"
        onChange={handleSearch}
      />

      <div className="cars">
        {filteredCars.map((c) => (
          <div className="car-card">
            <h2>{c.car}</h2>

            <p>
              <b>ID:</b> {c.id}
            </p>

            <p>
              <b>Model:</b> {c.car_model}
            </p>

            <p>
              <b>Color:</b> {c.car_color}
            </p>

            <p>
              <b>Year:</b> {c.car_model_year}
            </p>

            <p>
              <b>VIN:</b> {c.car_vin}
            </p>

            <p>
              <b>Price:</b> {c.price}
            </p>

            <p>
              <b>Availability:</b>{" "}
              {c.availability ? "Available" : "Not Available"}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchCar;