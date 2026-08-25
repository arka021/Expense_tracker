function CategoryFilter() {
  return (
    <div className="category-filter">
      <label htmlFor="category">Filter by Category:</label>

      <select id="category">
        <option value="all">All Categories</option>
        <option value="food">Food</option>
        <option value="transport">Transport</option>
        <option value="shopping">Shopping</option>
        <option value="bills">Bills</option>
        <option value="other">Other</option>
      </select>
    </div>
  );
}

export default CategoryFilter;
