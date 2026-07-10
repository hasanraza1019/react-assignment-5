function Filters({
  category,
  setCategory,
  price,
  setPrice,
  rating,
  setRating,
  sort,
  setSort
}) {


  return (

    <aside className="filter-box">


      <h2>
        Filters ⚙️
      </h2>



      <div className="filter-group">

        <label>
          Category
        </label>


        <select

          value={category}

          onChange={(e)=>setCategory(e.target.value)}

        >

          <option value="All">
            All Food
          </option>

          <option value="Burger">
            🍔 Burger
          </option>

          <option value="Pizza">
            🍕 Pizza
          </option>

          <option value="Shawarma">
            🌯 Shawarma
          </option>


        </select>


      </div>





      <div className="filter-group">


        <label>
          Price
        </label>



        <select

          value={price}

          onChange={(e)=>setPrice(e.target.value)}

        >


          <option value="All">
            All Prices
          </option>


          <option value="500">
            Under Rs.500
          </option>


          <option value="800">
            Under Rs.800
          </option>


          <option value="1200">
            Under Rs.1200
          </option>


          <option value="1500">
            Under Rs.1500
          </option>


        </select>


      </div>







      <div className="filter-group">


        <label>
          Rating ⭐
        </label>



        <select

          value={rating}

          onChange={(e)=>setRating(e.target.value)}

        >


          <option value="0">
            All Ratings
          </option>


          <option value="4">
            ⭐ 4.0 & Above
          </option>


          <option value="4.2">
            ⭐ 4.2 & Above
          </option>


          <option value="4.5">
            ⭐ 4.5 & Above
          </option>


          <option value="4.8">
            ⭐ 4.8 & Above
          </option>


          <option value="4.9">
            ⭐ 4.9 & Above
          </option>


        </select>


      </div>







      <div className="filter-group">


        <label>
          Sort By
        </label>



        <select

          value={sort}

          onChange={(e)=>setSort(e.target.value)}

        >


          <option value="">
            Recommended
          </option>


          <option value="priceLow">
            Price Low → High
          </option>


          <option value="priceHigh">
            Price High → Low
          </option>


          <option value="ratingLow">
            Rating Low → High
          </option>


          <option value="ratingHigh">
            Rating High → Low
          </option>


        </select>


      </div>





    </aside>

  );

}


export default Filters;