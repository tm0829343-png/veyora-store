
import Link from "next/link";

export default function Dashboard() {
  return (
    <main>
      <h1>Veyora Market Dashboard</h1>

      <p>Welcome to your account!</p>

      <h2>Manage Your Account</h2>

      <ul>
        <li>My Profile</li>
        <li>My Orders</li>
        <li>My Products</li>
        <li>Seller Center</li>
        <li>Account Settings</li>
      </ul>

      <Link href="/products">Explore Products</Link>
    </main>
  );
}
