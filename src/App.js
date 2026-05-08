import { useEffect } from "react";

import Navigation from "./Navigation"

const App = () => {

  useEffect(() => {

    fetch("https://myfakeapi.com/api/cars/")
      .then((res) => res.json())
      .then((data) => {
        localStorage.setItem("cars", JSON.stringify(data.cars));
      });

  }, []);

  return (
    <>
      <Navigation/>
    </>
  );
};

export default App;