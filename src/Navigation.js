import { Link, Routes, Route } from "react-router-dom";

import SignUp from "./SignUp";
import Login from "./Login";
import SearchCar from "./SearchCar";
import AddCar from "./AddCar";
import UpdateCar from "./UpdateCar";
import RemoveCar from "./RemoveCar";


const Navigation = () => {
  return (
    <>
    <div className="nav">
        <Link to="/signup">Sign Up</Link>
         <Link to="/login">Sign In</Link>
          <Link to="/add">Add Car</Link>
          <Link to="/update">Update Car</Link>
           <Link to="/remove">Remove Car</Link>
       < Link to="/search">Search</Link>
       
     </div>

     <Routes>
        <Route path="/" element={<SignUp />} />
         <Route path="/signup" element={<SignUp />} />
         <Route path="/login" element={<Login />} />
           <Route path="/add" element={<AddCar />} />
           <Route path="/update" element={<UpdateCar />} />
             <Route path="/remove" element={<RemoveCar/>} />   
         <Route path="/search" element={<SearchCar />} />
        
      </Routes>
    </>
  );
};

export default Navigation;