import { Link } from 'react-router-dom';

export default function Navbar({ cartCount, onOpenCart, onOpenOrders }) {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" style={{ textDecoration: 'none' }}>
          <span className="brand-dot"></span>
          <h1>Nordic Living</h1>
        </Link>

        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button className="cart-trigger" onClick={onOpenOrders}>
            <span>Orders</span>
          </button>

          <button className="cart-trigger" onClick={onOpenCart}>
            <span>Cart</span>
            <span className="cart-badge">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
