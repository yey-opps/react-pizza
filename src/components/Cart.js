// import React from 'react';
// import './cart.css'

// const Cart = ({cart}) => {
//   return (
//     <div className="cart-container">
//       <div>
//         <h2>Your Cart</h2>
//         <ul>
//           {cart.map((pizza, index) => (
//             <li key={index} className="cart-item">
//               {pizza.name} - ${pizza.price}
//             </li>
//           ))}
//         </ul>
//         <p className="total">
//           Total: ${cart.reduce((total, pizza) => total + pizza.price, 0)}</p>
//       </div>

//     </div>
//   )
// }

// export default Cart


//! 
import React from 'react';
import './cart.css';

const Cart = ({ cart }) => {
  return (
    <div className="cart-container">
      <div>
        <h2>Your Cart</h2>
        <ul>
          {cart.map((product, index) => (
            <li key={index} className="cart-item">
              {product.name} - ${product.price}
            </li>
          ))}
        </ul>
        <p className="total">
          Total: ${cart.reduce((total, product) => total + product.price, 0)}
        </p>
      </div>
    </div>
  );
};

export default Cart;
