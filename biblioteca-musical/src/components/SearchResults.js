import React from "react";
import Song from "./Song";

const SearchResults = ({songs, addToLibrary}) => {
  return (
    <div className="search-results">
      <h2>Search Results</h2>
      {songs.map(song => (
        <Song key={song.id} {...song} onAdd={() => addToLibrary(song)} />
      ))}
    </div>
  );
}

export default SearchResults;