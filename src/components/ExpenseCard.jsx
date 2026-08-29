function ExpenseCard() {
  return (
    <div className="expense-card">
      <div className="expense-info">
        <h3>Groceries</h3>
        <p>Food</p>
      </div>

      <div className="expense-amount">
        <span>₹500</span>
        <button>Add To Card</button>
      </div>
    </div>
  );
}

export default ExpenseCard;
