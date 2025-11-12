import PlantItem from "./PlantItem"
import PLANTS from "../../data";

export default function PlantList({ addToCart }) {
  return (
    <section>
      <h2>Available Plants</h2>
      <div className="plant-grid">
        {PLANTS.map((plant) => (
              <PlantItem key={plant.id} plant={plant} addToCart={addToCart}/>
        ))}
      </div>
    </section>
  );
}