

function CategoryFilter() {
  

  return (
    <div className="category-filter">
      <label htmlFor="category">
        Filter by Category:
      </label>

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
    </div>
  );
}

export default CategoryFilter;
