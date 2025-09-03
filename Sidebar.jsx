import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  return (
    <aside style={{ width: "25%", padding: "10px" }}>
      <h3>Categories</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>
          <Link to={""}>All</Link>
        </li>
        {categories.map((cat) => (
          <li key={cat}>
            <Link to={`${cat.slug}`}>{cat}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
