import "./goals.css";

export function HomeGoals() {
  return (
    <section id="goals" className="mist-section" aria-labelledby="goals-title" data-mist-scene>
      <div className="mist-container mist-goals">
        <h2 id="goals-title" data-reveal>Why we're building Misty</h2>
        <div className="mist-goals-text" data-reveal-stagger>
          <p>
            AI is changing how people learn, make things and work, but most AI tools still leave one person alone in a
            chat. We're building a place where people and their agents do all three together.
          </p>
          <p>
            Misty works with the agents and plans you already have, and we never resell AI or add a markup. It's open
            source and free with every feature, on our cloud or your own server.
          </p>
        </div>
      </div>
    </section>
  );
}
