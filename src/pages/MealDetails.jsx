import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { Button } from "@heroui/react";

export default function MealDetails() {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    axios
      .get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then((res) => setMeal(res.data.meals[0]));
  }, [id]);

  if (!meal) return null;

  
  const ingredients = [];
  for (let i = 1; i <= 10; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {
      ingredients.push({
        ingredient: ingredient.trim(),
        measure: measure ? measure.trim() : "",
      });
    }
  }

  return (
    <>
      <div className="grid pt-8 lg:ml-64 md:grid-cols-3 gap-10">
        <div>
          <h1 className="text-3xl font-bold mb-4 text-orange-500">
            {meal.strMeal}
          </h1>
          <img src={meal.strMealThumb} className="rounded-xl mb-6 w-full" />
          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <Button
              as="a"
              href={meal.strYoutube}
              target="_blank"
              rel="noopener noreferrer"
              color="danger"
            >
              <i className="fa-brands fa-youtube me-2"></i>Youtube
            </Button>

            <Button
              as="a"
              href={meal.strSource}
              target="_blank"
              rel="noopener noreferrer"
              color="success"
            >
              <i className="fa-solid fa-globe me-2"></i>Source
            </Button>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold pt-5 pb-2 ">Instructions:</h3>
          <p className="text-black font-semiboldmb-2 leading-relaxed">
            {meal.strInstructions}
          </p>
        </div>

        
        <div>
          <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
            <h3 className="text-2xl font-semibold mb-4 pb-2 border-b border-gray-300">
              Ingredients
            </h3>
            <ul className="space-y-3">
              {ingredients.map((item, i) => (
                <li
                  key={i}
                  className="flex border-b items-center justify-between p-3"
                >
                  <div className="flex items-center">
                    <span className="font-medium text-gray-800">
                      {item.ingredient}:
                    </span>
                  </div>
                  <span className="font-semibold text-orange-600">
                    {item.measure || "To taste"}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
