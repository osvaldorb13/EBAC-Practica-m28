import React from "react";
import Song from "./Song";

const Library = ({songs}) => {
    return (
        <div className="library">
            <h2>Library</h2>
      {songs.map(song => (
        <Song key={song.id} {...song} />
      ))}
        </div>
    );
};

export default Library;