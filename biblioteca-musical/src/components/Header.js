import React from "react";

const Header = ({appTitle}) => {
  return (
    <>
      <h1 className='app-title'>{appTitle}</h1>
    </>
  );
}

export default Header;