import Products from '../myData/products.json';
import { useState, useEffect, useRef } from 'react';

function ExpenseForm() {
  const [keyWord, setKeyWord] = useState("");
  const [storeKeyword, setStorekeyword] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false);

  const categoryRef = useRef(null);

  // Get unique categories
  const categories = [
    ...new Set(
      Products.products.map((product) => product.category)
    )
  ];
  
  // Search categories and limit to 5
  const results = categories
    .filter((category) =>
      category.toLowerCase().includes(keyWord.toLowerCase())
    )
    .slice(0, 5);

  // Select category
  const handleSelect = (category) => {
    setKeyWord(category);
    setShowSuggestions(false);
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        categoryRef.current &&
        !categoryRef.current.contains(event.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <section className="expense-form">
      <h2>Add Expense</h2>

      <form>
        <div className="form-group">
          <label>Expense Name</label>
          <input
            type="text"
            placeholder="e.g. Groceries"
          />
        </div>

        <div className="form-group">
          <label>Amount</label>
          <input
            type="number"
            placeholder="e.g. 500"
          />
        </div>

        {/* Category */}
        <div
          className="form-group category-wrapper"
          ref={categoryRef}
        >
          <label htmlFor="category">Category</label>

          <input
            id="category"
            type="text"
            placeholder="Search category..."
            value={keyWord}
            onFocus={() => setShowSuggestions(true)}
            onChange={(e) => {
              setKeyWord(e.target.value);
              setShowSuggestions(true);
            }}
          />

          {showSuggestions && results.length > 0 && (
            <div className="suggestions">
              {results.map((category) => (
                
                <div
                  key={category}
                  className="suggestion"
                  onClick={() => handleSelect(category)}
                >
                  {category}
                </div>
              ))}
            </div>
          )}
        </div>

        <button type="submit">
          Add Expense
        </button>
      </form>
    </section>
  );
}

export default ExpenseForm;
