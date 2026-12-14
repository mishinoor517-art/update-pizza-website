import { useEffect } from 'react';
import NavBlock from './components/NavBlock.jsx';
import HeroBlock from './components/HeroBlock.jsx';
import MenuBlock from './components/MenuBlock.jsx';
import IngredientsBlock from './components/IngredientsBlock.jsx';
import SectionBlock from './components/SectionBlock.jsx';
import StoryBlock from './components/StoryBlock.jsx';
import SectionBlock2 from './components/SectionBlock2.jsx';
import SectionBlock3 from './components/SectionBlock3.jsx';
import ContactBlock from './components/ContactBlock.jsx';
import FooterBlock from './components/FooterBlock.jsx';
import StickyBlock from './components/StickyBlock.jsx';
import WafBlock from './components/WafBlock.jsx';
import OvBlock from './components/OvBlock.jsx';
import DrawerBlock from './components/DrawerBlock.jsx';

let loaded = false;

export default function App() {
  // Website ki JavaScript, page render hone ke baad tarteeb se load hoti hai
  useEffect(() => {
    if (loaded) return;
    loaded = true;
    ['js/script1.js', 'js/script2.js', 'js/script3.js'].forEach((src) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      document.body.appendChild(s);
    });
  }, []);

  return (
    <>
      <NavBlock />
      <HeroBlock />
      <MenuBlock />
      <IngredientsBlock />
      <SectionBlock />
      <StoryBlock />
      <SectionBlock2 />
      <SectionBlock3 />
      <ContactBlock />
      <FooterBlock />
      <StickyBlock />
      <WafBlock />
      <OvBlock />
      <DrawerBlock />
    </>
  );
}
