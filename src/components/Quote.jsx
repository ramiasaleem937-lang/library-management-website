import { Link } from "react-router-dom";
import reading from "../assets/bookshelf1.jpg";
function Quote() {
  return (
    <>
    <section className="about-library" id="about-content">

  <div className="about-image">
    <img src={reading} alt="Library" />
  </div>

  <div className="about-content">

    <span className="about-tag">
      ONLINE LIBRARY
    </span>

    <h2>
      Every Book Opens <br /> A New World
    </h2>

    <p>
      Discover thousands of inspiring books, timeless classics,
      and modern bestsellers. Our digital library connects
      curious minds with knowledge, imagination, and endless
      opportunities to learn.
    </p>
    <div className="hero-buttons"></div>

    <Link to="/books" className="browse-btn">
    Browse Books
  </Link>

  </div>

</section>
<section className="quote-section">

      <div className="quote-card">

        <span className="quote-title">
          ✨ Quote of the Day
        </span>

        <h2>
          “A reader lives a thousand lives before he dies.
          The man who never reads lives only one.”
        </h2>

        <h4>— George R. R. Martin</h4>

        <button className="quote-btn">
          Explore Library
        </button>

      </div>

    </section>
    

</>
  );
}

export default Quote;