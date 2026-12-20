import { createFileRoute } from "@tanstack/react-router";

const SITE_URL = "https://the300.sociisgroup.com/club-64";
const INVITATION_SIGNUP_URL =
  "https://webforms.pipedrive.com/f/6iEA8PbvvDewZc4Vtm20L6NFz3xhnG4RSBORuI2QqnwdPQGUCC4GNSBrJF1KZcbB0n";
const DESCRIPTION =
  "Club 64 is a private SociisGroup membership bringing together people from business, culture, hospitality and civil society.";

export const Route = createFileRoute("/club-64")({
  head: () => ({
    meta: [
      { title: "Club 64 | SociisGroup" },
      { name: "description", content: DESCRIPTION },
      { name: "theme-color", content: "#102e2a" },
      { property: "og:title", content: "Club 64 | SociisGroup" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
      { rel: "stylesheet", href: "/fonts/institution.css" },
      { rel: "stylesheet", href: "/club-64.css" },
    ],
  }),
  component: Club64,
});

function Club64() {
  return (
    <div className="club64-page">
      <header className="club64-header">
        <a href="/" aria-label="SociisGroup home">
          <img src="/media/logo-master.svg" width="150" alt="sociisgroup" />
        </a>
        <nav aria-label="Club 64 navigation">
          <a href="/">SociisGroup home</a>
          <a href="/#participate">Take part</a>
        </nav>
      </header>

      <main>
        <section className="club64-cover" aria-labelledby="club64-title">
          <img
            src="/media/club64-cover.webp"
            width="800"
            height="1067"
            alt="Club 64 for Humanity — a personal invitation"
            fetchPriority="high"
          />
          <h1 id="club64-title" className="sr-only">Club 64 for Humanity</h1>
        </section>

        <section className="club64-invitations" aria-labelledby="club64-invitations-title">
          <div>
            <p className="club64-kicker">Stay in touch</p>
            <h2 id="club64-invitations-title">Future invitations</h2>
            <p>
              Sign up to hear about future Club 64 invitations. This is optional and separate from
              membership; you can still get in touch with me directly to arrange a conversation.
            </p>
            <a
              className="club64-invitations-link"
              href={INVITATION_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Sign up for future invitations <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <section className="club64-intro">
          <p className="club64-kicker">Private membership by SociisGroup</p>
          <h2>Beyond your usual circles.</h2>
          <p>
            A private membership for up to 64 people from business, culture, hospitality and civil
            society. A place to get to know people outside your own field and talk honestly about
            what we can change.
          </p>
          <a className="club64-cta" href="mailto:jeremie@sociisgroup.com?subject=Club%2064%20%7C%20A%20personal%20conversation">
            Start a conversation <span aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="club64-details" aria-labelledby="club64-details-title">
          <div className="club64-wrap">
            <p className="club64-kicker">What membership makes room for</p>
            <h2 id="club64-details-title">A year in Club 64</h2>
            <div className="club64-grid">
              <article>
                <h3>A small, private circle</h3>
                <p>
                  Membership is by personal invitation and limited to 64 people. We bring together
                  people who are curious about other perspectives and generous with what they know.
                </p>
              </article>
              <article>
                <h3>Two conversations a year</h3>
                <p>
                  We make time for two member conversations a year, to exchange ideas and learn from
                  people outside our own field.
                </p>
              </article>
              <article>
                <h3>Work you help make possible</h3>
                <p>
                  Membership supports SociisGroup’s work, including BEE, our AI companion for
                  comparing everyday options and making more sustainable choices.
                </p>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="club64-footer">
        <a href="/">← SociisGroup home</a>
        <a href="mailto:jeremie@sociisgroup.com">jeremie@sociisgroup.com</a>
      </footer>
    </div>
  );
}
