import React from "react";

function Navbar(props) {
  // console.log(props.settheme)

  function chngTheme() {
    props.settheme("dark");
  }
  return (
    <div>
      <button onClick={chngTheme}>Change Theme</button>
    </div>
  );
}

export default Navbar;
