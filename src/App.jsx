import Header from './components/Header.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import OrderPage from './pages/OrderPage.jsx';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <CatalogPage />
        <OrderPage />
      </main>
    </>
  );
}

export default App;
