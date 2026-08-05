import { useState, useEffect } from "react";
import atomic from "../assets/atomic.jpg";
import alchemist from "../assets/alchemist.jpg";
import richdad from "../assets/richdad.jpg";
import monk from "../assets/monk.jpg";
import psychology from "../assets/psychology.jpg";

function FeaturedBooks() {
  const books = [
  { image: atomic, title: "Atomic Habits" },
  { image: alchemist, title: "The Alchemist" },
  { image: richdad, title: "Rich Dad Poor Dad" },
  { image: monk, title: "Think Like A Monk" },
  { image: psychology, title: "Psychology of Money" },
];
const [bookList, setBookList] = useState(books);

useEffect(() => {
  const interval = setInterval(() => {

    setBookList((prevBooks) => {
      const updated = [...prevBooks];

      const firstBook = updated.shift(); // remove first book

      updated.push(firstBook); // add it to the end

      return updated;
    });

  }, 2500);

  return () => clearInterval(interval);

}, []);
  return (
    <section className="featured-books" id="featured">

      <div className="section-heading">
        <h2>Featured Collection</h2>
        <p>Discover our readers' favorite books.</p>
      </div>

      <div className="bookshelf">

  {bookList.map((book, index) => (
    <div
      className="book"
      key={index}
    >
      <img src={book.image} alt={book.title} />
      <span>{book.title}</span>
    </div>
  ))}

</div>

      <div className="wood-shelf"></div>

      

    </section>
    
  );
  
}

export default FeaturedBooks;