// app/components/RecipeGrid.jsx
"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import RecipeCard from "./RecipeCard";
import Paginate from "./Paginate";
import FilterSortComponent from "./FilterSort";
import SkeletonGrid from "./SkeletonMain";

const RecipeGrid = () => {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "";
  const tagsParam = searchParams.get("tags") || "";
  const tags = tagsParam ? tagsParam.split(",") : [];
  const numSteps = parseInt(searchParams.get("numSteps"), 10) || "";
  const ingredients = searchParams.get("ingredients") || "";
  const sortOption = searchParams.get("sortOption") || "";
  const skip = parseInt(searchParams.get("skip"), 10) || 0;
  const search = searchParams.get("search") || "";

  const [recipes, setRecipes] = useState([]);
  const [count, setCount] = useState(undefined);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const [res, catRes] = await Promise.all([
          fetch(
            `/api/recipe?search=${encodeURIComponent(search)}&skip=${skip}&category=${encodeURIComponent(category)}&tags=${encodeURIComponent(tags.join(","))}&numSteps=${numSteps}&ingredients=${encodeURIComponent(ingredients)}&sortOption=${encodeURIComponent(sortOption)}`,
            { cache: "no-store" }
          ),
          fetch(`/api/categories`, { cache: "no-store" }),
        ]);

        if (!res.ok) throw new Error("Failed to fetch recipes");
        if (!catRes.ok) throw new Error(`HTTP error! Status: ${catRes.status}`);

        const recipeData = await res.json();
        const catData = await catRes.json();

        setRecipes(recipeData.recipes || []);
        setCount(recipeData.count);
        setCategories(catData.categories || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [skip, search, category, tagsParam, numSteps, ingredients, sortOption]);

  if (loading) {
    return <SkeletonGrid />;
  }

  if (error) {
    return (
      <div className="min-h-[400px] flex items-center justify-center">
        <div className="text-red-500 bg-red-50 px-6 py-4 rounded-lg shadow-sm">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-1 sm:px-6 lg:px-8 py-8">
      <FilterSortComponent
        categories={categories}
        search={search}
        count1={count}
      />

      {recipes.length === 0 ? (
        <div className="min-h-[400px] flex items-center justify-center">
          <div className="text-gray-500 bg-gray-50 px-6 py-4 rounded-lg shadow-sm">
            No recipes found matching your criteria
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-6">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe._id} recipe={recipe} />
          ))}
        </div>
      )}
      <Paginate
        skip={skip}
        searchParams={{
          search,
          category,
          tags: tagsParam,
          numSteps: numSteps ? numSteps.toString() : "",
          ingredients,
          sortOption,
        }}
      />
    </div>
  );
};

export default RecipeGrid;

