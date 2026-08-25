function ExpenseForm() {
  return (
    <section className="expense-form">
      <h2>Add Expense</h2>

      <form>
        <div className="form-group">
          <label>Expense Name</label>
          <input type="text" placeholder="e.g. Groceries" />
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input type="number" placeholder="e.g. 500" />
        </div>

        <div className="form-group">
          <label>Category</label>
          <select>
            <option value="">Select category</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="shopping">Shopping</option>
            <option value="bills">Bills</option>
            <option value="other">Other</option>
          </select>
        </div>

        <button type="submit">Add Expense</button>
      </form>
    </section>
  );
}

export default ExpenseForm;
