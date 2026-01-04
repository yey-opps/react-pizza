// import React, { useState } from 'react';
// import PizzaList from './components/PizzaList';
// import Navbar from './components/Navbar';
// import AddPizza from './components/AddPizza';
// import Cart from './components/Cart';
// import { BrowserRouter, Route, Routes} from 'react-router-dom';

// const App = () => {

//   const [cart, setCart] = useState([]);


//   const addToCart = (pizza) => {
//     setCart([...cart, pizza]);
//   };

//   const removeFromCart = (pizzaToRemove) => {
//     setCart((prevCart) =>
//     prevCart.filter((pizza) => pizza.id !== pizzaToRemove.id)
//     );
//   };

//   return (
//       <BrowserRouter>
//         <Navbar />

//         <Routes>
//         <Route
//           path="/"
//           element={<PizzaList addToCart={addToCart} removeFromCart={removeFromCart} />}
//         />
//           <Route path="/add" element={<AddPizza />} />
//           <Route path="/cart" element={<Cart cart={cart} />} />
//         </Routes>
      
//       </BrowserRouter>
//   );
// };

// export default App;




//! 
import React, { useState } from 'react';
import ProductList from './components/ProductList'; // Rename PizzaList to ProductList
import Navbar from './components/Navbar';
import AddProduct from './components/AddProduct'; // Rename AddPizza to AddProduct
import Cart from './components/Cart';
import { BrowserRouter, Route, Routes} from 'react-router-dom';

const App = () => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => { // Change parameter name from pizza to product
    setCart([...cart, product]);
  };

  const removeFromCart = (productToRemove) => { // Change parameter name from pizzaToRemove to productToRemove
    setCart((prevCart) =>
      prevCart.filter((product) => product.id !== productToRemove.id)
    );
  };

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<ProductList addToCart={addToCart} removeFromCart={removeFromCart} />} // Update component reference from PizzaList to ProductList
        />
        <Route path="/add" element={<AddProduct />} /> // Update component reference from AddPizza to AddProduct
        <Route path="/cart" element={<Cart cart={cart} />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
