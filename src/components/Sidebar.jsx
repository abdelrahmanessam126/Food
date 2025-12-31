// components/Sidebar.jsx
import React, { useState } from "react";
import logo from "../assets/logo-BfNap0Pe.png";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>

      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-orange-500 text-white p-2 rounded-md"
      >
        <i className="fa-solid fa-bars text-xl"></i>
      </button>

      <aside
        className={`w-64 bg-white shadow-lg p-4
  fixed top-0 left-0 h-full z-40
  transition-transform duration-300
  ${open ? "translate-x-0" : "-translate-x-full"}
  lg:translate-x-0`}
      >
        <img src={logo} alt="" />

        <Link to={""}>
          <h2 className="ps-2 text-xl rounded-xl p-2 shadow-lg shadow-orange-300 border-orange-500 bg-orange-400 text-white mb-6">
            <i className="fa-solid fa-utensils me-2" />
            Meals
          </h2>
        </Link>

        <Link to={""}>
          <h2 className="ps-2 text-2xl rounded-xl mt-2 p-3 border-[1px] border-black text-black mb-6">
            <i className="fa-solid fa-utensils me-2" />
            Ingredients
          </h2>
        </Link>

        <Link to={""}>
          <h2 className="ps-2 text-2xl rounded-xl mt-2 p-3 border-[1px] border-black text-black mb-6">
            <i className="fa-solid fa-utensils me-2" />
            Area
          </h2>
        </Link>
      </aside>
    </>
  );
}
