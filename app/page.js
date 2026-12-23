import Gallery from "./Gallery";
import ToTop from "./ToTop";

// Rebuild the page once a day so the copyright year stays current.
export const revalidate = 86400;

export default function Page() {
  return (
    <>
      <a className="skip" href="#work">Skip to photographs</a>

      <header className="site">
        <a className="name" href="#top">Visonix</a>
        <nav aria-label="Main"><a href="#work">Work</a><a href="#about">About</a></nav>
      </header>

      <main>
        <div className="hero">
          <h1>People, animals and open country, photographed by Visonix</h1>
          <div className="strip">
            <img src="/images/shoreline.jpg" alt="Woman in a long yellow dress standing at the edge of a pale green sea" style={{ objectPosition: "60% 80%" }} />
            <img src="/images/ginger.jpg" alt="Ginger cat tipping its head right back to look at the camera" style={{ objectPosition: "50% 65%" }} />
            <img src="/images/leather.jpg" alt="Man in round sunglasses, a brown leather jacket and a tie, looking off to one side" style={{ objectPosition: "23% 30%" }} />
            <img src="/images/ponies.jpg" alt="Two shaggy ponies resting their heads together in the snow" style={{ objectPosition: "42% 50%" }} />
          </div>
        </div>

        <section id="work" aria-labelledby="work-title">
          <Gallery />
          <noscript><p className="note">The photographs need JavaScript to load. You can still get in touch below.</p></noscript>
          <p className="note">These are sample images: free stock photographs of people and animals, and computer-rendered landscapes. They hold the layout until the team’s own work is in.</p>
        </section>

        <section id="about" aria-labelledby="about-title">
          <img src="/images/herd.jpg" width="960" height="636" loading="lazy" alt="Three horses with windblown manes in a green valley" />
          <div>
            <h2 id="about-title">We wait for the real moment</h2>
            <p>Visonix is a photography team. We like a laugh nobody planned, an animal that has forgotten the camera, and weather that is about to change.</p>
            <dl>
              <dt>People</dt><dd>Portraits, performers and everyday life.</dd>
              <dt>Animals</dt><dd>Pets at home and horses out on the hills.</dd>
              <dt>Places</dt><dd>Mountains, water, desert and night skies.</dd>
            </dl>
          </div>
        </section>
      </main>

      <footer>
        <p className="mark">Visonix</p>
        <p className="end">© {new Date().getFullYear()} Visonix</p>
      </footer>
      <ToTop />
    </>
  );
}
