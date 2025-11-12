import { useState } from "react";
import PlantList from "./components/plants/PlantList";
import Cart from "./components/cart/Cart";
import PLANTS from "./data";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(plant) {
    // console.log("Cart before find:", cart);
    // console.log("Looking for plant:", plant);

    const existingItem = cart.find((item) => {
      // console.log("Checking item:", item);
      return item.id === plant.id;
    });

    // console.log("Existing item found:", existingItem);

    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item.id === plant.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      setCart(updatedCart);
    } else {
      setCart([...cart, { ...plant, quantity: 1 }]);
    }
  }

  console.log("Current cart after update:", cart);


  function removeFromCart(plant) {
  const updatedCart = cart
    .map((item) =>
      item.id === plant.id
        ? { ...item, quantity: item.quantity - 1 }
        : item
    )
    .filter((item) => item.quantity > 0);

  setCart(updatedCart);
};

return (
    <main>
      <h1>Proper Plants 🌱</h1>
      <PlantList plants={PLANTS} addToCart={addToCart} />
      <Cart cart={cart} removeFromCart={removeFromCart} addToCart={addToCart}/>
    </main>
  );

  }

  // TEACHERS CODE Bellow 
  // const removeFromCart = (itemToRemove) => {
  //   setCart(
  //     cart
  //     .map((item) => item.id === itemToRemove.id ? {...item, quantity: item.quantity - 1}
  //     : item,
  //   )
  //   .filter((item) => item.quanity > 0),
  //   );
  // };


