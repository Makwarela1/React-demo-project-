import "./App.css";
import Hero from "./components/Hero";
import BottomSection from "./components/BottomSection";

import Navbar from "./components/Navbar";
function App() {
  return (
    <section >
      <div>
        <Navbar />
        <Hero />
        <BottomSection />
      </div>
    </section>
  );
}

export default App;
