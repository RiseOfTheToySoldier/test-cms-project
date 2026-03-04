import heroImg from "../assets/hero.svg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-center">
        <div className="hero-title">
          <h1>Contentful CMS</h1>
          <p>
            Handmade holiday hustle lost luggage lamentations lead to liberation
            truffle fries fixation recycled record revival resistance flea
            market find frenzy minimalist melancholy pop-up shop paradise
            handmade holiday. Indigo-dyed indigo disaster mocktail mixology
            masterpiece muddled hand-knitted happiness postmodern pottery pop-up
            packed with patrons minimalist mug moment.
          </p>
        </div>
        <div className="img-container">
          <img src={heroImg} alt="woman and the browser" className="img" />
        </div>
      </div>
    </section>
  );
};
export default Hero;
