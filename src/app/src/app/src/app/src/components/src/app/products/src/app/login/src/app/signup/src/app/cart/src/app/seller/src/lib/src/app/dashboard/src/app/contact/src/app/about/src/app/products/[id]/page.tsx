
type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { id } = await params;

  return (
    <main>
      <h1>Product Details</h1>
      <p>Product ID: {id}</p>
      <p>Product information will appear here.</p>
      <button>Add to Cart</button>
    </main>
  );
}
