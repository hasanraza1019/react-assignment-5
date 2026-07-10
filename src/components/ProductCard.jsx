function ProductCard({ product, toggleFavorite, favorites }) {


  const isFavorite = favorites.some(
    (item) => item.id === product.id
  );


  return (

    <div className="product-card">


      <div className="image-box">


        <img

          src={product.image}

          alt={product.title}

        />



        <button

          className="favorite"

          onClick={() => toggleFavorite(product)}

        >

          {isFavorite ? "❤️" : "🤍"}

        </button>




        <span className="rating-badge">

          ⭐ {product.rating}

        </span>


      </div>







      <div className="product-content">



        <div className="category-tag">

          {product.category}

        </div>





        <h2>

          {product.title}

        </h2>





        <p>

          {product.description}

        </p>







        <div className="bottom">



          <h3>

            Rs. {product.price}

          </h3>





          <button className="cart-btn">

            Add +

          </button>



        </div>




      </div>




    </div>

  );

}


export default ProductCard;