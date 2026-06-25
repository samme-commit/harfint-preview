import { ContactSection } from "./components/ContactSection/ContactSection";
import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { Intro } from "./components/Intro/Intro";
import { Products } from "./components/Products/Products";
import { Services } from "./components/Services/Services";
import { StickyBooking } from "./components/StickyBooking/StickyBooking";
import "./App.css";

export default function App() {
  return (
    <main className="preview-page">
      <Header />
      <Hero />
      <Intro />
      <Services />
      <Products />
      <ContactSection />
      <StickyBooking />
    </main>
  );
}