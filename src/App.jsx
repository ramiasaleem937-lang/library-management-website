import { BrowserRouter, Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Hero from "./pages/HeroPage";
import About from "./pages/AboutPage";
import Books from "./pages/BooksPage";
import Authors from "./pages/AuthorsPage";
import Contact from "./pages/ContactPage";

import "./App.css";

function App() {
  const categories = [
  {
    id: 1,
    icon: "📖",
    title: "Fiction",
    description: "Explore imaginative stories and timeless novels."
  },
  {
    id: 2,
    icon: "💰",
    title: "Finance",
    description: "Learn investing, wealth building, and money management."
  },
  {
    id: 3,
    icon: "🧠",
    title: "Self Development",
    description: "Build better habits and improve your mindset."
  },
  {
    id: 4,
    icon: "💻",
    title: "Technology",
    description: "Programming, software, and modern innovations."
  },
  {
    id: 5,
    icon: "🏛️",
    title: "History",
    description: "Discover civilizations and historical events."
  }
];
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Hero />} />

        <Route path="/about" element={<About />} />

        <Route path="/books" element={<Books />} />

        <Route path="/authors" element={<Authors />} />

        <Route path="/contact" element={<Contact />} />
        

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;