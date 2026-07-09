import { useState } from "react";
import "./App.css";

const products = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    title: "Classic Beef Burger",
    description:
      "Juicy grilled beef patty topped with cheddar cheese.",
    price: 749,
    category: "Burger",
    rating: 4.8,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&q=80",
    title: "Crispy Zinger Burger",
    description:
      "Crispy chicken fillet with iceberg lettuce.",
    price: 699,
    category: "Burger",
    rating: 4.7,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=800&q=80",
    title: "Chicken Shawarma",
    description:
      "Tender marinated chicken wrapped in soft pita.",
    price: 499,
    category: "Shawarma",
    rating: 4.6,
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    title: "Arabic Shawarma",
    description:
      "Authentic Arabic-style shawarma.",
    price: 699,
    category: "Shawarma",
    rating: 4.9,
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    title: "Pepperoni Pizza",
    description:
      "Loaded with pepperoni and mozzarella.",
    price: 1399,
    category: "Pizza",
    rating: 4.9,
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&q=80",
    title: "Chicken Fajita Pizza",
    description:
      "Spicy fajita chicken with mozzarella.",
    price: 1499,
    category: "Pizza",
    rating: 4.8,
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80",
    title: "BBQ Smash Burger",
    description:
      "Double smashed beef patties.",
    price: 899,
    category: "Burger",
    rating: 4.9,
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80",
    title: "Beef Shawarma",
    description:
      "Slow-roasted beef strips.",
    price: 599,
    category: "Shawarma",
    rating: 4.7,
  },
  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800&q=80",
    title: "Margherita Pizza",
    description:
      "Fresh mozzarella and basil.",
    price: 1199,
    category: "Pizza",
    rating: 4.5,
  },
];

function App() {
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("All");
  const [rating, setRating] = useState("All");
  const [sort, setSort] = useState("");

  let filtered = [...products];

  if (category !== "All") {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (price !== "All") {
    filtered = filtered.filter((p) => p.price <= Number(price));
  }

  if (rating !== "All") {
    filtered = filtered.filter((p) => p.rating >= Number(rating));
  }

  if (sort === "lowPrice") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sort === "highPrice") {
    filtered.sort((a, b) => b.price - a.price);
  }

  if (sort === "lowRating") {
    filtered.sort((a, b) => a.rating - b.rating);
  }

  if (sort === "highRating") {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="container">
      <h1>Food Collection</h1>

      <div className="filters">
        <select onChange={(e) => setCategory(e.target.value)}>
          <option>All</option>
          <option>Burger</option>
          <option>Pizza</option>
          <option>Shawarma</option>
        </select>

        <select onChange={(e) => setPrice(e.target.value)}>
          <option value="All">Price</option>
          <option value="600">Below 600</option>
          <option value="900">Below 900</option>
          <option value="1500">Below 1500</option>
        </select>

        <select onChange={(e) => setRating(e.target.value)}>
          <option value="All">Rating</option>
          <option value="4.5">4.5+</option>
          <option value="4.7">4.7+</option>
          <option value="4.9">4.9</option>
        </select>

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="lowPrice">Price Low → High</option>
          <option value="highPrice">Price High → Low</option>
          <option value="lowRating">Rating Low → High</option>
          <option value="highRating">Rating High → Low</option>
        </select>
      </div>

      <div className="cards">
        {filtered.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.title} />

            <h2>{item.title}</h2>

            <p>{item.description}</p>

            <div className="cardBottom">

  <div className="priceRating">
    <h3>Rs. {item.price}</h3>
    <h4>⭐ {item.rating}</h4>
  </div>

  <span>{item.category}</span>

</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;