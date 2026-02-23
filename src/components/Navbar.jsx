import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="flex items-center justify-center gap-x-10 font-thin text-2xl mb-10">

      <NavLink className={(e) => e.isActive ? "text-red-400":""}  to="/">
        Home
      </NavLink>

      <NavLink className={(e) => e.isActive ? "text-red-400":""} to="/about">
        About
      </NavLink>

      <NavLink className={(e) => e.isActive ? "text-red-400" :""} to="/recipes">
        Recipes
      </NavLink>

       <NavLink className={` px-3 py-2 bg-lime-400  rounded-2xl ${(e) => e.isActive ? "text-red-400":""}`} to="/create-recipes">
       Create Recipes
      </NavLink>
      
    </div>
  );
};

export default Navbar;
