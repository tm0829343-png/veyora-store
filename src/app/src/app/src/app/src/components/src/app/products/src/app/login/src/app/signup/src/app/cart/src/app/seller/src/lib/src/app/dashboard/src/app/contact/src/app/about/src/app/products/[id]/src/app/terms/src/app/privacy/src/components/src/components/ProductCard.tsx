
type ProductCardProps = {
  name: string;
  price: string;
  image: string;
};

export default function ProductCard({
  name,
  price,
  image,
}: ProductCardProps) {
  return (
    <div>
      <img
        src={image}
        alt={name}
        width="200"
      />

      <h3>{name}</h3>

      <p>Price: {price}</p>

      <button>Add to Cart</button>
    </div>
  );
}
