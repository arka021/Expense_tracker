import { useState } from 'react';
import heroImg from './assets/hero.png';
import reactLogo from './assets/react.svg';
import viteLogo from './assets/vite.svg';
import './App.css';
import Navbar from './components/Navbar';
import ExpenseForm from './components/ExpenseForm';
import ExpenseSummary from './components/ExpenseSummary';
import ExpenseList from './components/ExpenseList';
import CategoryFilter from './components/CategoryFilter';
import Add_to_card from './components/Add_to_card';

function App() {
  const [count, setCount] = useState(0);
  const [cart, setCart] = useState([]);



  return (
    <>
      <Navbar cart={cart} />
      <main>
        <ExpenseSummary />
        <ExpenseForm />
        <CategoryFilter />
        <ExpenseList />
        <Add_to_card
        cart={cart}
        setCart={setCart}
      />
      </main>
    </>
  );
}

export default App;
