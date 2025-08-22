import "../css/Favorites.css"

function Favorites() {
  return (
    <div className="favorites-empty">
      <h1>No Favorite Movies Yet</h1>
      <p>Start adding movies to your favurites and they will appear here</p>
      {/* Render favorite items here */}
    </div>
  );
}

export default Favorites;
