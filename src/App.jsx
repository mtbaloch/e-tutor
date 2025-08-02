import Header from "./components/navigation/Header";
import { Routes, Route } from "react-router";
import Home from "./page/Home";
import About from "./page/About";
import Contact from "./page/Contact";
import Courses from "./page/Courses";
import BecomeInstructor from "./page/BecomeInstructor";
import Footer from "./components/footer/Footer";

function App() {
  return (
    <>
      <Header />

      {/* here all the pages of our website will render on the basis of routing system */}

     <main className="min-h-screen">
       <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/become-an-instructor" element={<BecomeInstructor />} />
      </Routes>
     </main>

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
