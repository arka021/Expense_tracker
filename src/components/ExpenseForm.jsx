import { useState } from "react";

function ExpenseForm() {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    category: "",
  });

  const [expenses, setExpenses] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newExpenses = [
      ...expenses,
      formData,
    ];

    console.log(newExpenses);

    setExpenses(newExpenses);

    // Clear form
    setFormData({
      name: "",
      amount: "",
      category: "",
    });
  };

  return (
    <section className="expense-form">
      <h2>Add Expense</h2>

      <form onSubmit={(e)=>handleSubmit}>
        <div className="form-group">
          <label>Expense Name</label>

          <input
            type="text"
            placeholder="e.g. Groceries"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
          />
        </div>

        <div className="form-group">
          <label>Amount</label>

          <input
            type="number"
            placeholder="e.g. 500"
            value={formData.amount}
            onChange={(e) =>
              setFormData({
                ...formData,
                amount: e.target.value,
              })
            }
          />
        </div>

        <div className="form-group">
          <label>Category</label>

          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({
                ...formData,
                category: e.target.value,
              })
            }
          >
            <option value="">Select category</option>
            <option value="food">Food</option>
            <option value="transport">Transport</option>
            <option value="shopping">Shopping</option>
            <option value="bills">Bills</option>
            <option value="other">Other</option>
          </select>
        </div>

        <button type="submit">
          Add Expense
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;
