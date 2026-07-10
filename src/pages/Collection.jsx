import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
import SearchBar from "../components/SearchBar";


function Collection() {


  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("All");
  const [rating, setRating] = useState("0");
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");



  // Local Storage Favorites

  const [favorites, setFavorites] = useState(() => {

    const savedFavorites = localStorage.getItem("favorites");

    return savedFavorites
      ? JSON.parse(savedFavorites)
      : [];

  });




  const toggleFavorite = (product) => {


    let updatedFavorites;


    const exists = favorites.find(
      (item) => item.id === product.id
    );



    if (exists) {


      updatedFavorites = favorites.filter(
        (item) => item.id !== product.id
      );


    }

    else {


      updatedFavorites = [
        ...favorites,
        product
      ];


    }



    setFavorites(updatedFavorites);



    localStorage.setItem(
      "favorites",
      JSON.stringify(updatedFavorites)
    );


  };






  let filteredProducts = products.filter((item) => {


    return (

      (category === "All" || item.category === category)

      &&

      (price === "All" || item.price <= Number(price))

      &&

      (item.rating >= Number(rating))

      &&

      (
        item.title
        .toLowerCase()
        .includes(search.toLowerCase())
      )

    );


  });







  // Sorting

  if(sort === "priceLow"){

    filteredProducts.sort(
      (a,b)=>a.price-b.price
    );

  }



  if(sort === "priceHigh"){

    filteredProducts.sort(
      (a,b)=>b.price-a.price
    );

  }



  if(sort === "ratingLow"){

    filteredProducts.sort(
      (a,b)=>a.rating-b.rating
    );

  }



  if(sort === "ratingHigh"){

    filteredProducts.sort(
      (a,b)=>b.rating-a.rating
    );

  }








  return (

    <div className="collection-page">



      <section className="hero">


        <div>

          <h1>
            Discover Delicious Food 🍔
          </h1>


          <p>
            Explore premium burgers, pizzas and shawarmas
            with amazing taste.
          </p>


        </div>


      </section>






      <SearchBar

        search={search}

        setSearch={setSearch}

      />








      <div className="layout">





        <Filters

          category={category}
          setCategory={setCategory}

          price={price}
          setPrice={setPrice}

          rating={rating}
          setRating={setRating}

          sort={sort}
          setSort={setSort}

        />








        <div className="products">



          {


            filteredProducts.length > 0 ?



            filteredProducts.map((product)=>(


              <ProductCard


                key={product.id}


                product={product}


                toggleFavorite={toggleFavorite}


                favorites={favorites}


              />


            ))





            :



            <div className="empty">


              <h2>
                No Food Found 😔
              </h2>


              <p>
                Try changing your filters
              </p>


            </div>



          }





        </div>



      </div>



    </div>

  );

}


export default Collection;