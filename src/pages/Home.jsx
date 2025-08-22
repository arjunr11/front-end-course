
import MovieCard from "../components/MovieCard";
import { useState } from "react";
import "../css/Home.css";

function Home() {
    const [searchQuery, setSearchQuery] = useState("");
    console.log("component is called"); 



    const movies = [
        {
            id: 1,
            title: "Inception",
            releaseDate: "2010-07-16",
            rating: "8.8",
            url: "C:\\Users\\BSTC\\Pictures\\project-managment.png"
        },

        {
            id: 2,
            title: "Terminator",
            releaseDate: "2015-07-16",
            rating: "8.8",
            url: "https://example.com/inception.jpg"
        },
        {
            id: 3,
            title: "Matrix",
            releaseDate: "2017-07-16",
            rating: "8.9",
            url: "https://example.com/inception.jpg"
        }
    ];
    const handleSearch = (e) => {
        e.preventDefault()
        // const filteredMovies = movies.filter(movie =>
        //     movie.title.toLowerCase().includes(searchTerm.toLowerCase())
        // );
        // setMovies(filteredMovies);

        alert(searchQuery)
        setSearchQuery("----------")

    };

    return (
        <div className="home">
            
            <form onSubmit={handleSearch} className="search-form">
                <input
                    type="text"
                    placeholder="Search for a movie..."
                    className="search-input"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                />

                <button type="submit" className="search-button">Search</button>
            </form>
            <div className="movie-grid">
                {movies.map(
                    (movie) =>
                        movie.title.toLowerCase().startsWith(searchQuery) && (
                            <MovieCard key={movie.id} movie={movie} />
                        ))}
            </div>
            <h1>Welcome to the Movie App</h1>
        </div>
    );

}

export default Home;
