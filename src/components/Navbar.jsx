import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="navbar-container">
      <nav className="navbar">

        <div className="logo">
          📚 <span>OnlineLibrary</span>
        </div>

        <ul className="nav-links">

          <li className="dropdown">
            <Link to="/">Home ▾</Link>

            <ul className="dropdown-menu">
              <li><a href="#home">Hero Banner</a></li>
              <li><a href="#featured">Featured Books</a></li>
              <li><a href="#about-content">Explore Collection</a></li>
            </ul>
          </li>

          <li className="dropdown">
            <Link to="/about">About ▾</Link>
      

            <ul className="dropdown-menu">
              <li><a href="#about-hero">About Library</a></li>
              <li><a href="#library-rules">Library Rules</a></li>
              <li><a href="#faq-section">FAQs</a></li>
            </ul>
          </li>

          <li className="dropdown">
            <Link to="/books">Books ▾</Link>

            <ul className="dropdown-menu">
              <li><a href="#books-hero">Book Collection</a></li>
              <li><a href="#library-shelf">Book Details</a></li>
              <li><a href="#borrow-form">Borrow Book</a></li>
            </ul>
          </li>

          <li className="dropdown">
            <Link to="/authors">Authors ▾</Link>

            <ul className="dropdown-menu">
              <li><a href="#authors">Featured Authors</a></li>
              <li><a href="#categories">Categories</a></li>
            </ul>
          </li>

          <li className="dropdown">
            <Link to="/contact">Contact ▾</Link>

            <ul className="dropdown-menu">
              <li><a href="#contact">Contact Form</a></li>
            </ul>
          </li>

        </ul>

        <Link to="/books#borrow-form" className="borrow-btn">
    Borrow Book
</Link>

      </nav>
    </header>
  );
}

export default Navbar;