import React from 'react'
import ProductCard from './ProductCard'
import fridge from "../assets/images/fridge.jpg";
import tv from "../assets/images/tv.jpg";
import oven from "../assets/images/oven.JPG";
import mobile from "../assets/images/mobile.JPG";

function ProductList() {
    const products = [
        {id : 1,name :'fridge',price:20000,image:fridge},
        {id : 2,name :'TV',price:24000,image:tv},
        {id : 3,name :'oven',price:2000,image:oven},
        {id : 4,name :'mobile',price:72000,image:mobile},
    ]
  return (
     <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: "20px",
      }}>
        {products.map((product) => 
        <ProductCard item={product} key={product.id}/>
        )}
    </div>
  )
}

export default ProductList