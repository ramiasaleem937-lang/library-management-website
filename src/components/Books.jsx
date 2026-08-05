import { useState, useEffect } from "react";
import Swal from "sweetalert2";

import video from "../assets/library-video.mp4";
import atomic from "../assets/atomic.jpg";
import alchemist from "../assets/alchemist.jpg";
import richdad from "../assets/richdad.jpg";
import monk from "../assets/monk.jpg";
import psychology from "../assets/psychology.jpg";
import form from "../assets/form.jpg";
import deep from "../assets/deep.jpg";
import am from "../assets/am.jpg";
import ikigai from "../assets/ikigai.jpg";
import rich from "../assets/rich.jpg";
import you from "../assets/you.jpg";




const books = [
  {
    id: 1,
    title: "Atomic Habits",
    author: "James Clear",
    image: atomic,
    category: "Self Development",
    pages: 320,
    language: "English",
    status: "Available",
    description:
      "Tiny changes lead to remarkable results. Learn how to build good habits and break bad ones."
  },
  {
    id: 2,
    title: "The Alchemist",
    author: "Paulo Coelho",
    image: alchemist,
    category: "Novel",
    pages: 208,
    language: "English",
    status: "Available",
    description:
      "A timeless story about following your dreams and discovering your personal legend."
  },
  {
    id: 3,
    title: "Rich Dad Poor Dad",
    author: "Robert Kiyosaki",
    image: richdad,
    category: "Finance",
    pages: 336,
    language: "English",
    status: "Borrowed",
    description:
      "A practical guide to financial literacy, investing, and building wealth."
  },
  {
    id: 4,
    title: "Think Like a Monk",
    author: "Jay Shetty",
    image: monk,
    category: "Motivation",
    pages: 352,
    language: "English",
    status: "Available",
    description:
      "Train your mind for peace, purpose, and lasting happiness."
  },
  {
    id: 5,
    title: "The Psychology of Money",
    author: "Morgan Housel",
    image: psychology,
    category: "Finance",
    pages: 256,
    language: "English",
    status: "Available",
    description:
      "Understand why people make financial decisions and how to think better about money."
  },
  {
    id:6,
    title:"Deep Work",
    author:"Cal Newport",
    image:deep,
    category:"Productivity",
    pages:304,
    language:"English",
    status:"Borrowed",
    description:"Master focused success in a distracted world."
},
{
    id:7,
    title:"The 5 AM Club",
    author:"Robin Sharma",
    image:am,
    category:"Self Development",
    pages:336,
    language:"English",
    status:"Available",
    description:"Own your mornings and elevate your life."
},
{
    id:8,
    title:"Ikigai",
    author:"Héctor García",
    image:ikigai,
    category:"Lifestyle",
    pages:208,
    language:"English",
    status:"Available",
    description:"Discover the Japanese secret to a long and happy life."
},
{
    id:9,
    title:"Think and Grow Rich",
    author:"Napoleon Hill",
    image:rich,
    category:"Finance",
    pages:320,
    language:"English",
    status:"Available",
    description:"Classic principles for achieving personal success."
},
{
    id:10,
    title:"The Mountain Is You",
    author:"Brianna Wiest",
    image:you,
    category:"Self Help",
    pages:248,
    language:"English",
    status:"Available",
    description:"Transform self-sabotage into self-mastery."
},
];

function Books() {
  useEffect(() => {
  if (window.location.hash === "#borrow-form") {
    const form = document.getElementById("borrow-form");

    if (form) {
      setTimeout(() => {
        form.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  }
}, []);
  const [selectedBook, setSelectedBook] = useState(books[0]);
  const [fade, setFade] = useState(false);
  return (
    <div className="books-page">

      {/* Hero Section */}
      <section className="books-hero"> id="books-hero"

        <video
          autoPlay
          muted
          loop
          playsInline
          className="hero-video"
        >
          <source src={video} type="video/mp4" />
        </video>

        <div className="hero-overlay">

          <h1>Explore Our Book Collection</h1>

          <p>
            Discover thousands of books across fiction,
            technology, history, science, and more.
          </p>

          <div className="hero-buttons">
            <button className="browse-btn">
              Browse Books
            </button>

            <button className="borrow-btn">
              Borrow Now
            </button>
          </div>

        </div>

      </section>
      <section className="library-shelf" >

    <h2>Explore Our Library</h2>

    <p>
        Click on any book to discover its details.
    </p>

    <div className="shelf">

  {books.map((book) => (

    <div
      key={book.id}
      className={`book-item ${
        selectedBook.id === book.id ? "active-book" : ""
      }`}
      onClick={() => {

    setFade(true);

    setTimeout(() => {

        setSelectedBook(book);

        setFade(false);

    },250);

}}
    >

      <span className="selected-tag">
        Selected
      </span>

      <img
        src={book.image}
        alt={book.title}
      />

    </div>

  ))}

</div>

</section>
<section className={`book-dashboard ${fade ? "fade-out" : "fade-in"}`}>

  <div className="dashboard-image">

    <img
      src={selectedBook.image}
      alt={selectedBook.title}
    />

  </div>

  <div className="dashboard-content">

    <h2>{selectedBook.title}</h2>

    <h4>{selectedBook.author}</h4>

    <div className="dashboard-info">

      <p><strong>Category:</strong> {selectedBook.category}</p>

      <p><strong>Pages:</strong> {selectedBook.pages}</p>

      <p><strong>Language:</strong> {selectedBook.language}</p>

      <p><strong>Status:</strong> {selectedBook.status}</p>

    </div>

    <p className="dashboard-description">
      {selectedBook.description}
    </p>

    <button>Borrow Book</button>

  </div>

</section>
{/* ================= Borrow Book ================= */}

<section className="borrow-section" id="borrow-form">

    <div className="borrow-left">

        <span>REQUEST A BOOK</span>

        <h2>Borrow Your Favorite Book</h2>

        <p>
            Fill out the form below to request a book from our
            digital library. We'll review your request and
            notify you as soon as it's available.
        </p>

        <img src={form} alt="Book" />

    </div>

    <div className="borrow-right">

        <form
        className="borrow-form"
  onSubmit={(e) => {
    e.preventDefault();

    Swal.fire({
      icon: "success",
      title: "Request Submitted!",
      text: "Your borrow request has been received successfully.",
      confirmButtonText: "Awesome!",
      confirmButtonColor: "#4CAF50",
    }).then(() => {
      e.target.reset();
    });
  }}
>

            <input
                type="text"
                placeholder="Full Name"
            />

            <input
                type="email"
                placeholder="Email Address"
            />

            <input
                type="tel"
                placeholder="Phone Number"
            />

            <select>

                <option>Select a Book</option>

                {books.map((book)=>(
                    <option key={book.id}>
                        {book.title}
                    </option>
                ))}

            </select>

            <textarea
                rows="5"
                placeholder="Why do you want this book? (Optional)"
            ></textarea>

            <button type="submit">
                Borrow Book
            </button>

        </form>

    </div>

</section>
{/* ================= BOOK COLLECTION ================= */}

<section className="book-collection">

    <div className="collection-heading">

        <span>OUR COLLECTION</span>

        <h2>Explore Our Books</h2>

        <p>
            Discover our carefully selected collection of inspiring,
            educational, and bestselling books.
        </p>

    </div>

    <div className="collection-grid">

        {books.map((book) => (

            <div className="collection-card" key={book.id}>

                <img
                    src={book.image}
                    alt={book.title}
                />

                <span
                    className={
                        book.status === "Available"
                            ? "status available"
                            : "status borrowed"
                    }
                >
                    {book.status}
                </span>

                <h3>{book.title}</h3>

                <h4>{book.author}</h4>

                <p>{book.category}</p>

                <button
                    className={
                        book.status === "Available"
                            ? "borrow-btn-card"
                            : "disabled-btn"
                    }
                    disabled={book.status !== "Available"}
                >
                    {book.status === "Available"
                        ? "Borrow Book"
                        : "Unavailable"}
                </button>

            </div>

        ))}

    </div>

</section>
    </div>
  );
}

export default Books;