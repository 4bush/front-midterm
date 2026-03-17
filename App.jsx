import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Header />
      <Home />
      <Footer />
      {/* <left />  ← это была ошибка, убрал */}
    </div>
  );
}

export default App;