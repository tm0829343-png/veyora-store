
const categories = [
  "Paintings & Art",
  "Clothing",
  "Shoes",
  "Electronics",
  "Furniture",
  "Buildings & Architecture",
  "Stadium Designs",
  "Digital Products",
  "Sports Equipment",
  "Home & Garden",
];

export default function Categories() {
  return (
    <main>
      <h1>All Categories</h1>

      <p>Explore products from every category.</p>

      <ul>
        {categories.map((category) => (
          <li key={category}>
            {category}
          </li>
        ))}
      </ul>
    </main>
  );
}
