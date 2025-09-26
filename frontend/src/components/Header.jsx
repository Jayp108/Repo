import React from "react";

const Header = ({ title }) => {
  return (
    <header style={{ marginBottom: "20px", textAlign: "center" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>{title}</h1>
    </header>
  );
};

export default Header;
