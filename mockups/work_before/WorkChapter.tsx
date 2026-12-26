import { Recording } from "./Recording";
import "./work.css";

/** The Work chapter: real desktop, iPhone, iPad recordings and the New Bot screen in a clean editorial layout. */
export function WorkChapter() {
  return (
    <section id="work" className="mist-section work-showcase" aria-labelledby="work-title" data-mist-scene>
      <div className="mist-container work-stack">
        <header className="tpl-head">
          <h2 id="work-title" className="bento-title">Put all your agents to work at once</h2>
          <p className="tpl-lead">
            Run parallel agents on your Mac, steer them from your iPhone or iPad, and hand recurring jobs to Bots.
          </p>
        </header>

        <div className="work-row work-row-primary">
          <figure className="work-shot">
            <div className="work-window">
              <Recording
                name="work-loop"
                width={2240}
                height={1192}
                alt="Misty on a Mac showing multiple workspaces, active agents, and Bots alongside a live Claude Code conversation."
              />
            </div>
            <figcaption className="work-caption">
              <h3>Workspaces</h3>
              <p>Give every project its own agent, running across any computer you own.</p>
            </figcaption>
          </figure>

          <figure className="work-shot work-shot-phone">
            <div className="work-bezel" data-device="phone">
              <span>
                <Recording
                  name="devices-iphone"
                  width={756}
                  height={1644}
                  alt="Misty on an iPhone. Ana tells Claude Code on her MacBook to keep the menu open; it edits two files and the tests pass."
                />
              </span>
            </div>
            <figcaption className="work-caption">
              <h3>On your phone</h3>
              <p>They keep going with Misty closed. Review diffs and steer runs from anywhere.</p>
            </figcaption>
          </figure>
        </div>

        <div className="work-row work-row-secondary">
          <figure className="work-shot work-shot-tablet">
            <div className="work-bezel" data-device="tablet">
              <span>
                <Recording
                  name="devices-ipad"
                  width={1584}
                  height={1092}
                  alt="Misty on an iPad. The Harbor team follows the checkout update together in the #launch channel."
                />
              </span>
            </div>
            <figcaption className="work-caption">
              <h3>On iPad</h3>
              <p>Stay in sync with your team’s channels and agent updates from the couch or on the go.</p>
            </figcaption>
          </figure>

          <figure className="work-shot work-shot-bot">
            <div className="work-window">
              <img
                className="recording"
                src="/screenshots/home/new-bot.webp"
                width={1024}
                height={1150}
                loading="lazy"
                alt="Creating the Bot Scout in Misty with a recurring job, Claude engine, Harbor Space, and avatar."
              />
            </div>
            <figcaption className="work-caption">
              <h3>Scheduled Bots</h3>
              <p>Give a Bot a name, a schedule, and a job. Nothing is posted until you approve it.</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
