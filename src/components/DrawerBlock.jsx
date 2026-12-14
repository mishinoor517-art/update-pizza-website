export default function DrawerBlock() {
  return (
    <>
      <aside id="drawer" aria-label="Cart"><div className="dh"><h3 id="dt">Your cart</h3><button id="cx" aria-label="Close">✕</button></div>
<div id="cartv" style={{"display":"flex","flexDirection":"column","flex":"1","minHeight":"0"}}><div id="items"></div><div className="tl"><span>Subtotal</span><span id="sub"></span></div><div className="tl"><span>Delivery</span><span id="del"></span></div><div className="tl t"><span>Total</span><span id="tot"></span></div><button className="btn" id="co" style={{"marginTop":"1rem"}}>Checkout</button></div>
<form id="chk"><input name="name" placeholder="Full name" required /><input name="phone" placeholder="Phone" required /><input name="address" placeholder="Delivery address" required /><p className="mut">Pay on delivery. Payment gateway can be connected in submitOrder().</p><div className="tl t"><span>Total</span><span id="ct"></span></div><button className="btn">Place order</button> <button type="button" className="btn wa" id="wa">Order on WhatsApp</button> <button type="button" className="btn g" id="bk">Back</button><p id="om"></p></form></aside>
    </>
  );
}
