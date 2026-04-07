export default function FoodCard({ product }) {
  return (
    <div>
      <h2>{product.product_name}</h2>

      <p>{product.brands}</p>

      <img
        src={product.image_small_url || "https://via.placeholder.com/100"}
        alt="food"
      />

      <p>Calories: {product.nutriments?.["energy-kcal_100g"]}</p>
      <p>Protein: {product.nutriments?.proteins_100g}</p>
      <p>Carbs: {product.nutriments?.carbohydrates_100g}</p>
      <p>Fat: {product.nutriments?.fat_100g}</p>
    </div>
  );
}