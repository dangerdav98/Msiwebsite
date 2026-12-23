import Link from "next/link";
import "../checkout.css";

export default function CheckoutCancelPage() {
  return (
    <div className="checkout-page">
      <div className="checkout-nav">
        <Link href="/">
          Surface <b>Growth</b> Advisor
        </Link>
      </div>
      <main style={{ textAlign: "center" }}>
        <h1>Checkout Canceled</h1>
        <p className="checkout-sub">No charge was made. Have questions? Book a free call and we'll talk it through.</p>
        <p style={{ marginTop: 24 }}>
          <Link href="/book" style={{ color: "var(--gold)", fontWeight: 700 }}>
            Book a Free Call
          </Link>
        </p>
      </main>
    </div>
  );
}
