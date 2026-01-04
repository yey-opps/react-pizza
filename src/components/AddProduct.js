// import React, { useState } from 'react';
// import pizzas from '../data';

// const AddPizza = () => {

//   const [pizzaData, setPizzaData] = useState({
//     name: '',
//     price: 0,
//     description: '',
//     image: '', 
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setPizzaData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e) => {
//     //? pour arreter l'envoi au serv + custom logic handling 
//     e.preventDefault();

//     //? verification
//     if (pizzaData.name && pizzaData.price && pizzaData.description) {
//       const newPizza = {
//         id: pizzas.length + 1,
//         name: pizzaData.name,
//         price: parseFloat(pizzaData.price), 
//         description: pizzaData.description,
//         image: pizzaData.image,
//       };

//       //? updating pizza arr
//       pizzas.push(newPizza);

//       //? vider 
//       setPizzaData({
//         name: '',
//         price: '',
//         description: '',
//         image: '',
//       });

//       console.log(pizzas);
//     } else {
//       alert('Please fill in all fields.');
//     }
//   };

//   return (
//     <div>
//       <h2>Add a Pizza</h2>
//       <form onSubmit={handleSubmit}>
//         <label>
//           Name:
//           <input type="text" name="name" value={pizzaData.name} onChange={handleChange} />
//         </label>
//         <br />
//         <label >
//           Price:
//           <input type="number" name="price" value={pizzaData.price} onChange={handleChange} />
//         </label>
//         <br />
//         <label>
//           Description:
//           <textarea name="description" value={pizzaData.description} onChange={handleChange} />
//         </label>
//         <br />
//         <label>
//           Image URL:
//           <input type="text" name="image" value={pizzaData.image} onChange={handleChange} />
//         </label>
//         <br />
//         <button type="submit">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default AddPizza;


//!


import React, { useState } from 'react';
import products from '../data'; // Assuming you have a data file for parapharmacy products

const AddProduct = () => { // Change component name from AddPizza to AddProduct

  const [productData, setProductData] = useState({
    name: '',
    price: 0,
    description: '',
    ingredients: '', // Add ingredients field
    category: '', // Add category field
    image: '', 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Check for required fields for parapharmacy products
    if (productData.name && productData.price && productData.description && productData.ingredients && productData.category) {
      const newProduct = {
        id: products.length + 1,
        name: productData.name,
        price: parseFloat(productData.price), 
        description: productData.description,
        ingredients: productData.ingredients,
        category: productData.category,
        image: productData.image,
      };

      // Update product array
      products.push(newProduct);

      // Clear form fields
      setProductData({
        name: '',
        price: '',
        description: '',
        ingredients: '',
        category: '',
        image: '',
      });

      console.log(products);
    } else {
      alert('Please fill in all fields.');
    }
  };

  return (
    <div>
      <h2>Add a Product</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Name:
          <input type="text" name="name" value={productData.name} onChange={handleChange} />
        </label>
        <br />
        <label>
          Price:
          <input type="number" name="price" value={productData.price} onChange={handleChange} />
        </label>
        <br />
        <label>
          Description:
          <textarea name="description" value={productData.description} onChange={handleChange} />
        </label>
        <br />
        <label>
          Ingredients:
          <input type="text" name="ingredients" value={productData.ingredients} onChange={handleChange} />
        </label>
        <br />
        <label>
          Category:
          <input type="text" name="category" value={productData.category} onChange={handleChange} />
        </label>
        <br />
        <label>
          Image URL:
          <input type="text" name="image" value={productData.image} onChange={handleChange} />
        </label>
        <br />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddProduct; // Change export name from AddPizza to AddProduct
