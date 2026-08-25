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

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Navbar />
      <main>
        <ExpenseSummary />
        <ExpenseForm />
        <CategoryFilter />
        <ExpenseList />
      </main>
    </>
  );
}

export default App;
