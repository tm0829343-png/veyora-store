
export default function Cart() {
  return (
    <main>
      <h1>My Shopping Cart</h1>

      <p>Your selected products will appear here.</p>

      <h2>Order Summary</h2>

      <p>Subtotal: $0.00</p>
      <p>Shipping: $0.00</p>
      <h3>Total: $0.00</h3>

      <button disabled>
        Proceed to Checkout
      </button>
    </main>
  );
}
