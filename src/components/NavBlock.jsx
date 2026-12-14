export default function NavBlock() {
  return (
    <>
      <nav id="nav"><a className="logo" href="#hero">PIZZA-E-ZAKIA</a><div className="links" id="links"><a href="#hero">Home</a><a href="#menu">Our Menu</a><a href="#story">Our Story</a><a href="#ingredients">Ingredients</a><a href="#contact">Contact</a></div>
<div className="nr"><a className="btn mag ord" href="#menu">Order now</a><button id="cartb" aria-label="Open cart">🛒<span id="cnt">0</span></button><button id="burger" aria-label="Menu">☰</button></div></nav>
    </>
  );
}
