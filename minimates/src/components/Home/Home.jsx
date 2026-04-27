import React from "react";
import Nav from "./nav";
import Hero1 from "./hero1";
import Hero2 from "./hero2";
import Hero3 from "./hero3";
import Hero4 from "./hero4";
import Footer from "./footer";
import './Home.css';
const Home = () => {
  return (
    <div>
      <Nav />
      <Hero1 />
      <Hero2 />
      <Hero3 />
      <Hero4 />
      <Footer />
    </div>
  );
}
export default Home;