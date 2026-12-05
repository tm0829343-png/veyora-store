
import Link from "next/link";

export default function Header() {
  return (
    <header>
      <h1>Veyora Market</h1>
      <p>Buy and Sell Everything</p>

      <nav>
        <Link href="/">Home</Link>{" | "}
        <Link href="/products">Products</Link>{" | "}
        <Link href="/seller">Seller Center</Link>{" | "}
        <Link href="/cart">Cart</Link>{" | "}
        <Link href="/login">Login</Link>
      </nav>
    </header>
  );
}
