import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import { products } from './data/products.js';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <h2>Каталог товаров</h2>
        <ProductList products={products} />
      </main>
    </>
  );
}

export default App;
