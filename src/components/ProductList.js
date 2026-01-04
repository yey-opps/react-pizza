// import {React,useState, useEffect} from 'react';
// import pizzas from '../data';
// import './PizzaList.css';

// const PizzaList = ({addToCart, removeFromCart}) => {

//   const [filter, setFilter] = useState('all');

//   //? new array to iter over
//   const [filteredPizzas, setFilteredPizzas] = useState([]);

  
//   const filterPizzas = (priceFilter) => {
//     console.log('Filtering pizzas with:', priceFilter);
//     switch (priceFilter) {
//       case 'under50' :
//         return pizzas.filter((pizza) => pizza.price >= 50);
//         case 'under100':
//           return pizzas.filter((pizza) => pizza.price < 50 && pizza.price >= 100);
//       case 'above100':
//         return pizzas.filter((pizza) => pizza.price < 100);
//       default:
//         return pizzas;
//     }
//   }
    
//   const handleFilterChange = (event) =>{
//     setFilter(event.target.value);
//   }
  
//   //? Update filteredPizzas when filter or pizzas change
//   useEffect(() => {
//     console.log('Filter or pizzas changed');
//     const updatedFilteredPizzas = filterPizzas(filter);
//     console.log('Updated Filtered Pizzas:', updatedFilteredPizzas);
//     setFilteredPizzas(updatedFilteredPizzas);
//   }, [filter, pizzas]); 




//   return (
//     <div className="pizza-list-container">

//     <label>
//       Filter by Prix : 
//       <select value={filter} onChange={handleFilterChange}>
//         <option value='all'>All</option>
//         <option value='under50'>Under 50</option>
//         <option value='under100'>50 - 100</option>
//         <option value='above100'>Above 100</option>
//       </select>
//     </label> <br/> 

//       {filteredPizzas.map((pizza) => (
//         <div key={pizza.id} className="pizza-card">
//           <img src={pizza.image} alt={pizza.name} className="pizza-image" />
//           <h2>{pizza.name}</h2>
//           <p>{pizza.description}</p>
//           <p>Price: ${pizza.price}</p>

//           <button onClick={() => addToCart(pizza)} className="add-to-cart-button">
//           +🛒</button>

//           <button onClick={() => { 
//             console.log("Removing pizza:", pizza); // Add this line for debugging
//             removeFromCart(pizza);
//           }} className="remove-from-cart-button">
//             -🛒
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default PizzaList;


//!

import React, { useState, useEffect } from 'react';
import products from '../data'; // Assuming you have a data file for parapharmacy products
import './ProductList.css';

const ProductList = ({ addToCart, removeFromCart }) => {

  const [filter, setFilter] = useState('all');
  const [filteredProducts, setFilteredProducts] = useState([]);

  const filterProducts = (priceFilter) => {
    console.log('Filtering products with:', priceFilter);
    switch (priceFilter) {
      case 'under50':
        return products.filter((product) => product.price < 50);
      case 'under100':
        return products.filter((product) => product.price >= 50 && product.price < 100);
      case 'above100':
        return products.filter((product) => product.price >= 100);
      default:
        return products;
    }
  };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  useEffect(() => {
    console.log('Filter or products changed');
    const updatedFilteredProducts = filterProducts(filter);
    console.log('Updated Filtered Products:', updatedFilteredProducts);
    setFilteredProducts(updatedFilteredProducts);
  }, [filter, products]);

  return (
    <div className="product-list-container">

      <label>
        Filter by Price:
        <select value={filter} onChange={handleFilterChange}>
          <option value='all'>All</option>
          <option value='under50'>Under 50</option>
          <option value='under100'>50 - 100</option>
          <option value='above100'>Above 100</option>
        </select>
      </label> <br />

      {filteredProducts.map((product) => (
        <div key={product.id} className="product-card">
          <img src={product.image} alt={product.name} className="product-image" />
          <h2>{product.name}</h2>
          <p>{product.description}</p>
          <p>Price: ${product.price}</p>

          <button onClick={() => addToCart(product)} className="add-to-cart-button">
            +🛒
          </button>

          <button onClick={() => {
            console.log("Removing product:", product); // Add this line for debugging
            removeFromCart(product);
          }} className="remove-from-cart-button">
            -🛒
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
