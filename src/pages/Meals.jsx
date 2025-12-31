import { useEffect, useState } from "react";
import { Link, NavLink, useParams } from "react-router-dom";
import axios from "axios";

export default function Home() {
  const { name } = useParams(); 
  const [meals, setMeals] = useState([]);
  const [categories, setCategories] = useState([]);

  
  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/categories.php")
      .then((res) => setCategories(res.data.categories));
  }, []);

  
  useEffect(() => {
    const url = name
      ? `https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`
      : `https://www.themealdb.com/api/json/v1/1/search.php?s=`;

    axios
      .get(url)
      .then((res) => setMeals(res.data.meals || []))
      .catch((err) => console.error(err));
  }, [name]);

  return (
    <>
      <div className="lg:ml-64 pt-10">
        <h1 className="text-4xl font-bold pb-8 text-center bg-gradient-to-r from-orange-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
          Learn, Cook, Eat Your Food
        </h1>

        <div className="flex flex-wrap gap-5 mb-6">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-4 py-2 rounded-full font-medium ${
                isActive ? "bg-orange-500 text-white" : "bg-white"
              }`
            }
          >
            All
          </NavLink>

          {categories.map((cat) => (
            <NavLink
              key={cat.idCategory}
              to={`/category/${cat.strCategory}`}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full font-medium transition
               ${
                 isActive
                   ? "bg-orange-500 text-white"
                   : "bg-white hover:bg-orange-100"
               }`
              }
            >
              {cat.strCategory}
            </NavLink>
          ))}
        </div>

        <div className="grid pt-5 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-10">
          {meals.length === 0 && (
            <p className="col-span-full text-center text-gray-500">
              No meals found
            </p>
          )}

          {meals.map((meal) => (
            <Link key={meal.idMeal} to={`/meal/${meal.idMeal}`}>
              <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-4 pt-16 text-center relative">
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2">
                  <img
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    className=" w-50  h-35 hover:rotate-360 duration-500 rounded-full object-cover border-4 border-white shadow-md"
                  />
                </div>

                <h3 className="text-lg font-semibold mt-16">{meal.strMeal}</h3>

                <p className="text-sm text-green-600 flex items-center justify-center gap-1 mt-1">
                  🌍 {meal.strArea}
                </p>

                <button className="mt-4 bg-green-600 text-white px-6 py-2 rounded-full hover:bg-green-700 transition">
                  View Recipe
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
