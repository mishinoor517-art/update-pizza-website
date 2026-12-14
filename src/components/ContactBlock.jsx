export default function ContactBlock() {
  return (
    <>
      <section id="contact"><div className="w two"><div><h2>Contact</h2><p>Gulberg III, Lahore<br /><a href="tel:0310599663">0310599663</a><br /><a href="https://wa.me/92310599663" target="_blank" rel="noopener">WhatsApp: 0310599663</a></p><p className="mut">Open daily, 12 pm – 1 am.</p></div><form id="cf"><input placeholder="Name" required /><input type="email" placeholder="Email" required /><textarea rows="4" placeholder="Message" required></textarea><button className="btn">Send message</button><p id="cm" className="mut"></p></form></div></section>
    </>
  );
}
