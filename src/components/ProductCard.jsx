import React from 'react'

function ProductCard({item}) {
  return (
    <div >
    <img  width="150" src={item.image} />
      <h2>{item.name}</h2>
      <p>ID:{item.id} </p>
      <p>Price:{item.price} </p>
    </div>
  )
}

export default ProductCard