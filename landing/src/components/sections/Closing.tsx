import { SECTION_IDS, STEPS, TESTIMONIALS } from "@/lib/constants";
import StoreButtons from "@/components/ui/StoreButtons";

export function HowItWorks() {
  return (
    <section
      className="section"
      id={SECTION_IDS.howItWorks}
      aria-labelledby="how-title"
    >
      <div className="wrap">
        <div className="section__head" data-reveal>
          <p className="label">How it works</p>
          <h2 id="how-title" className="h2">
            From sign-up to first message in <em>minutes.</em>
          </h2>
        </div>
        <ol className="steps" data-reveal>
          {STEPS.map((step, i) => (
            <li key={step.title}>
              <p className="label">
                <b>Step {i + 1}</b>
              </p>
              <h3 className="h3">{step.title}</h3>
              <p className="body">{step.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section
      className="section"
      id={SECTION_IDS.testimonials}
      aria-labelledby="quotes-title"
    >
      <div className="wrap">
        <div className="section__head" data-reveal>
          <p className="label">From early-access teams</p>
          <h2 id="quotes-title" className="h2">
            What clinicians <em>say.</em>
          </h2>
        </div>
        <div className="quotes" data-reveal>
          {TESTIMONIALS.map((t) => (
            <figure className="quote" key={t.name}>
              <blockquote>&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption>
                <strong>{t.name}</strong>
                {t.role}, {t.org}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Download() {
  return (
    <section
      className="download on-dark"
      id={SECTION_IDS.download}
      aria-labelledby="download-title"
    >
      <div className="wrap download__inner">
        <p className="label">Get the app</p>
        <h2 id="download-title" className="display">
          Care deserves a calmer <em>conversation.</em>
        </h2>
        <p className="lede">
          Doqto is live on iPhone and Android. Free for verified physicians,
          HIPAA compliant from message one.
        </p>
        <StoreButtons />
      </div>
    </section>
  );
}
