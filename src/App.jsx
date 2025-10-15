import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainContent from "./components/MainContent";

function App() {
  const [cartCount, setCartCount] = useState(0);

  const handleAddToCart = () => {
    setCartCount((c) => c + 1);
  };

  return (
    <div className="min-h-dvh bg-[radial-gradient(1200px_600px_at_15%_-10%,rgba(45,212,191,0.18),transparent_60%),radial-gradient(900px_500px_at_95%_-5%,rgba(99,102,241,0.18),transparent_60%),radial-gradient(800px_500px_at_50%_120%,rgba(139,92,246,0.12),transparent_60%),linear-gradient(to_br,#f8fafc,#eef6ff)]">
      <Header cartCount={cartCount} />
      <MainContent onAddToCart={handleAddToCart} />
      <Footer />
    </div>
  );
}

export default App;
