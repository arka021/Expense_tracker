
function Navbar({ cart }) {
  return (
    <nav className="navbar">
      <h1>Expense Tracker</h1>

      <div className="navbar-links">
        <a href="#">Dashboard</a>
        <a href="#"> Add to Cart ({cart.length})</a>
      </div>
    </nav>
  );
}

export default Navbar;
