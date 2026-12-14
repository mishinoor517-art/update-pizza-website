export default function MenuBlock() {
  return (
    <>
      <section className="sec" id="menu"><div className="w"><h2>Our menu</h2><div className="fl" id="cats"><button className="on" data-c="pizza">🍕 Pizza</button><button data-c="burger">🍔 Burgers</button><button data-c="sides">🍟 Sides</button><button data-c="drinks">🥤 Drinks</button><button data-c="deals">🔥 Deals</button></div><div className="fl" id="fl"><button className="on" data-f="all">All</button><button data-f="chicken">Chicken</button><button data-f="meat">Meat</button><button data-f="veggie">Veggie</button></div><div id="grid"></div></div></section>
    </>
  );
}
