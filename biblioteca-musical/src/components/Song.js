import React from "react";

const Song = ({image, title, artist, album, onAdd}) => {
  return (
    <>
      <div className="song-card">
        <img src={image} alt={title} />
        <div className="song-details">
          <h2>{title}</h2>
          <h3>{artist}</h3>
          <h4>{album}</h4>
          {onAdd && <button className="add-button" onClick={onAdd}>Agregar a mi biblioteca</button>}
        </div>
      </div>
    </>
  );
}

export default Song;