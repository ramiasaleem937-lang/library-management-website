import {
  FaBookOpen,
  FaVolumeMute,
  FaClock,
  FaBan,
  FaLaptop,
  FaUsers,
} from "react-icons/fa";
import { useState, useEffect } from "react";
import libraryBg from "../assets/library5.jpg";
import faqImage from "../assets/library1.jpg";

import library from "../assets/library.jpg";
import library1 from "../assets/library1.jpg";
import library2 from "../assets/library2.jpg";
import library3 from "../assets/library3.jpg";
import library4 from "../assets/library4.jpg";

const faqs = [
  {
    question: "How can I borrow a book?",
    answer: "You can borrow books by filling out the Borrow Book Request form.",
  },
  {
    question: "How many books can I borrow?",
    answer: "Each member can borrow up to 5 books.",
  },
  {
    question: "Can I renew my borrowed books?",
    answer: "Yes, before the due date if no one has reserved them.",
  },
  {
    question: "What happens if I return a book late?",
    answer: "Late returns may result in a small fine.",
  },
  {
    question: "Is library membership free?",
    answer: "Yes, membership is free for all registered users.",
  },
];
function About() {
  const images = [library1, library2, library3, library4];

  const [currentImage, setCurrentImage] = useState(0);
  const [activeIndex, setActiveIndex] = useState(null);

const toggleFAQ = (index) => {
  setActiveIndex(activeIndex === index ? null : index);
};

  useEffect(() => {
    const slider = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(slider);
  }, []);

  return (
    <div className="about-page">

      {/* Hero Slider */}
      <section
        className="about-hero" id="about-hero"
        style={{
          backgroundImage: `url(${images[currentImage]})`,
        }}
      >
        <div className="hero-overlay">
          <h1>About Our Library</h1>
          <p>
            Where knowledge meets imagination and every book tells a story.
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="about-image">
          <img src={library} alt="Library" />
        </div>

        <div className="about-content">
          <h2>Welcome to BookNest Library</h2>

          <p>
            Our library is a place where readers of all ages can discover
            thousands of books, explore new ideas, and enjoy a peaceful learning
            environment.
          </p>

          <p>
            From classic novels to modern technology books, we provide
            resources that inspire learning, creativity, and lifelong
            education.
          </p>

          <button>Browse Collection</button>
        </div>
      </section>
      
      <section
  className="library-rules" id="library-rules"
  style={{
    backgroundImage: `linear-gradient(rgba(10,10,10,.75), rgba(10,10,10,.75)), url(${libraryBg})`,
  }}
>
  <div className="rules-heading">
    <span>Library Guidelines</span>
    <h2>Library Rules & Etiquette</h2>

    <p>
      We believe a library should be peaceful, welcoming, and inspiring.
      Please follow these simple guidelines to help create the best experience
      for every visitor.
    </p>
  </div>

  <div className="rules-grid">

    <div className="rule-card">
      <FaBookOpen className="rule-icon"/>
      <h3>Respect Books</h3>
      <p>Handle every book carefully and return it in excellent condition.</p>
    </div>

    <div className="rule-card">
      <FaVolumeMute className="rule-icon"/>
      <h3>Maintain Silence</h3>
      <p>Keep conversations quiet to ensure a peaceful study environment.</p>
    </div>

    <div className="rule-card">
      <FaClock className="rule-icon"/>
      <h3>Return On Time</h3>
      <p>Return borrowed books before the due date to avoid penalties.</p>
    </div>

    <div className="rule-card">
      <FaBan className="rule-icon"/>
      <h3>No Food & Drinks</h3>
      <p>Protect books and furniture by keeping food outside the library.</p>
    </div>

    <div className="rule-card">
      <FaLaptop className="rule-icon"/>
      <h3>Use Resources Wisely</h3>
      <p>Use computers, Wi-Fi, and study spaces responsibly.</p>
    </div>

    <div className="rule-card">
      <FaUsers className="rule-icon"/>
      <h3>Respect Everyone</h3>
      <p>Treat staff and fellow readers with kindness and courtesy.</p>
    </div>

  </div>

</section>
<section className="faq-section" id="faq-section">

  <div className="faq-heading">
    <h4>Frequently Asked Questions</h4>
    <h2>Everything You Need To Know</h2>
    <p>Have questions? We've answered them below.</p>
  </div>

  <div className="faq-container">

    <div className="faq-image">
      <img src={faqImage} alt="Library" />
    </div>

    <div className="faq-right">

      {faqs.map((faq, index) => (
        <div
          className={`faq-item ${activeIndex === index ? "active" : ""}`}
          key={index}
        >
          <div
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            <h3>{faq.question}</h3>
            <span>{activeIndex === index ? "−" : "+"}</span>
          </div>

          {activeIndex === index && (
            <p className="faq-answer">{faq.answer}</p>
          )}

        </div>
      ))}

    </div>

  </div>

</section>

    </div>

  );
}

export default About;