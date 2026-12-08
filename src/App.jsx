import Header from './components/Header.jsx';
import CatalogPage from './pages/CatalogPage.jsx';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <main className="container">
        <CatalogPage />
      </main>
    </>
  );
}

export default App;
