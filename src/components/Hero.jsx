import { Link } from "react-router-dom";
import libraryImage from "../assets/hero.jpg";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>
          Discover Your <br />
          Next Favorite Book
        </h1>

        <p>
          Explore thousands of books, discover inspiring authors,
          and enjoy reading anytime through our modern online library.
        </p>

        <div className="search-box">
          <input type="text" placeholder="Search books..." />
          <button>Search</button>
        </div>
<div className="hero-buttons">

  <Link to="/books" className="browse-btn">
    Browse Books
  </Link>

  <Link to="/contact" className="member-btn">
    Become a Member
  </Link>

</div>
      </div>

      <div className="hero-image">
        <img src={libraryImage} alt="Library" />
      </div>
    </section>
  );
}

export default Hero;