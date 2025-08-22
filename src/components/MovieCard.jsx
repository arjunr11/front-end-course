import "../css/MovieCard.css"
function MovieCard({movie}){
    function handleFavoriteClick() {
        AudioListener("clicked")
        // Handle favorite button click
    }


   return (
    <div className="movie-card">
      <img
        src={movie.url}
        alt={movie.title}
        className="movie-poster"
      />
      <h2 className="movie-title">{movie.title}</h2>
      <p className="movie-release">Release Date: {movie.releaseDate}</p>
      <p className="movie-rating">⭐ {movie.rating}</p>
    </div>
  );
}





export default MovieCard;