

export default function PlantItem({plant, addToCart}) {
  // console.log({plant});

  return (
    <article>
      <p>{plant.image}</p>
      <h3>{plant.name}</h3>
      <button onClick={() => addToCart(plant)}>Add To Cart</button>
    </article>
  );
}
