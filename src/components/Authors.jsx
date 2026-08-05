import { Link } from "react-router-dom";
import james from "../assets/james.jpg";
import paulo from "../assets/paulo.jpg";
import jay from "../assets/jay.jpg";
import robert from "../assets/robert.jpg";
import fiction from "../assets/fiction.jpg";
import finance from "../assets/finance.jpg";
import selfhelp from "../assets/selfhelp.jpg";
import technology from "../assets/technology.jpg";
import history from "../assets/history.jpg";




const authors = [

{
id:1,
image:james,
name:"James Clear",
genre:"Self Development",
quote:"Small habits create remarkable results.",
book:"Atomic Habits"
},

{
id:2,
image:paulo,
name:"Paulo Coelho",
genre:"Fiction",
quote:"When you want something, the universe conspires.",
book:"The Alchemist"
},

{
id:3,
image:jay,
name:"Jay Shetty",
genre:"Motivation",
quote:"Purpose begins with self-awareness.",
book:"Think Like a Monk"
},

{
id:4,
image:robert,
name:"Robert Kiyosaki",
genre:"Finance",
quote:"Financial education creates freedom.",
book:"Rich Dad Poor Dad"
}

];
function Authors() {
    const categories = [

{
id:1,
image:fiction,
title:"Fiction",
books:"120+ Books"
},

{
id:2,
image:finance,
title:"Finance",
books:"80+ Books"
},

{
id:3,
image:selfhelp,
title:"Self Development",
books:"95+ Books"
},

{
id:4,
image:technology,
title:"Technology",
books:"150+ Books"
},

{
id:5,
image:history,
title:"History",
books:"60+ Books"
}

];
  return (
    <>
<section className="authors-section">

    <div className="authors-heading" id="authors">

        <span>FEATURED AUTHORS</span>

        <h2>Meet Our Inspiring Authors</h2>

        <p>
            Discover the brilliant minds behind some of the world's
            most influential books. Explore their stories and browse
            their bestselling works in our library.
        </p>

    </div>

    <div className="authors-grid">

        {authors.map((author) => (

            <div className="author-card" key={author.id}>

                <img
                    src={author.image}
                    alt={author.name}
                />

                <h3>{author.name}</h3>

                <h4>{author.genre}</h4>

                <p className="author-quote">
                    "{author.quote}"
                </p>

                <span className="author-book">
                    📖 {author.book}
                </span>

                <Link to="/books">
                    <button>
                        View Books
                    </button>
                </Link>

            </div>

        ))}

    </div>

</section>
<section className="categories-section" id="categories">

    <div className="categories-title" id="categories">

        <span>BOOK CATEGORIES</span>

        <h2>Browse By Category</h2>

        <p>
            Discover books from different genres and find your next favorite read.
        </p>

    </div>

    <div className="categories-grid">

        {categories.map((category) => (

            <div className="category-card" key={category.id}>

                <img
                    src={category.image}
                    alt={category.title}
                />

                <div className="category-overlay">

                    <h3>{category.title}</h3>

                    <p>{category.books}</p>

                </div>

            </div>

        ))}

    </div>

</section>


</>
);


  
}

export default Authors;