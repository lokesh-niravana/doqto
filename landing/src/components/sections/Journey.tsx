"use client";

import { useEffect, useRef, useState } from "react";
import {
  AUDIENCES,
  BEATS,
  DESTINATION,
  DISAPPEAR_OPTIONS,
  MESSAGE,
  RECEIPTS,
  SECTION_IDS,
  SECURITY_FEATURES,
  SPECIALTIES,
} from "@/lib/constants";
import StoreButtons from "@/components/ui/StoreButtons";

const WAVE = Array.from({ length: 30 }, (_, i) =>
  Math.round(22 + 70 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)))
);
const REC_WAVE = WAVE.slice(0, 24);
const CIPHER =
  "9f3a c41e 07b2 d8e5 6a10 f2c9 4b7d e03f 81a6 5cd2 3e94 b70f a2c8 16d5 f94b 0e73 c5a1 8d2f 47b9 e60c 3a85 d1f7 92e4 0b6c 7fa3 58d0 c29e 14b6";

const NETWORK = [
  { initials: "AR", name: "Dr. Anika Rao", role: "Cardiology", c: "#35878f" },
  { initials: "JM", name: "Dr. James Mwangi", role: "Emergency Medicine", c: "#7a5cc2" },
  { initials: "PN", name: "Dr. Priya Nair", role: "Nephrology · on call", c: "#1e2a5a", on: true },
  { initials: "LO", name: "Dr. Lucia Ortiz", role: "Radiology", c: "#c2733a" },
  { initials: "TB", name: "Dr. Tom Becker", role: "Neurology", c: "#3a8f5c" },
];

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
const pad = (n: number) => String(n).padStart(2, "0");

const Ticks = ({ read }: { read?: boolean }) => (
  <svg className={read ? "ticks ticks--read" : "ticks"} viewBox="0 0 20 14">
    <path d="M1 7.5l4 4 8-9.5" />
    <path d="M9.5 11l.5.5 8.5-9.5" />
  </svg>
);

/*
 * SIGNATURE MOMENT — "one message, played through the app"
 * TRIGGER   scroll position, from the first screen to the end of the story
 * PHASES    recording panel (composed) → the note is sent and turns to
 *           ciphertext (sealed) → the app slides to My Network and back
 *           (routed) → second tick (delivered) → the note opens, plays, is
 *           read and answered (heard) → it fades and the thread closes (gone)
 * INPUT     the scrollbar; everything is 1:1 with it and fully reversible
 * MOBILE    the phone rises from the bottom edge; the same scenes play
 * REDUCED   each scene snaps to its end state as its section arrives
 * NO JS     the phone shows the recording panel
 */
export default function Journey() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const voiceRef = useRef<HTMLDivElement>(null);
  const replyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage) return;

    const beats = Array.from(root.querySelectorAll<HTMLElement>("[data-beat]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let vh = 1;
    let rootTop = 0;
    let rootH = 1;
    let tops: number[] = [];
    let spans: number[] = [];
    let last = -1;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      let current = 0;
      for (let i = 1; i < tops.length; i++) {
        if (y + vh * 0.5 >= tops[i]) current = i;
      }
      const r = [0, 0, 0, 0, 0, 0];
      for (let i = 1; i < tops.length; i++) {
        r[i] = reduced.matches
          ? i <= current
            ? 1
            : 0
          : clamp((y + vh * 0.8 - tops[i]) / spans[i], 0, 1);
        stage.style.setProperty(`--r${i}`, r[i].toFixed(3));
      }
      stage.style.setProperty(
        "--progress",
        clamp((y - rootTop) / Math.max(1, rootH - vh), 0, 1).toFixed(3)
      );
      const play = clamp(r[4] * 1.6 - 0.5, 0, 1);
      stage.dataset.tick = r[4] > 0.35 ? "3" : r[3] > 0.5 ? "2" : "1";
      stage.dataset.playing = String(play > 0 && play < 1);
      if (current !== last) {
        last = current;
        setActive(current);
      }
    };

    const measure = () => {
      vh = window.innerHeight;
      const y = window.scrollY;
      const box = root.getBoundingClientRect();
      rootTop = box.top + y;
      rootH = box.height;
      tops = beats.map((b) => b.getBoundingClientRect().top + y);
      spans = beats.map((b) => Math.max(1, Math.min(vh * 0.9, b.offsetHeight)));
      const gap = 8;
      stage.style.setProperty("--bh", String((voiceRef.current?.offsetHeight ?? 150) + gap));
      stage.style.setProperty("--rh", String((replyRef.current?.offsetHeight ?? 44) + gap));
      update();
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    reduced.addEventListener("change", measure);
    document.fonts?.ready.then(measure);

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      reduced.removeEventListener("change", measure);
    };
  }, []);

  const beat = BEATS[active];

  return (
    <div className="journey" ref={rootRef} id={SECTION_IDS.top}>
      <div className="wrap journey__grid">
        <div className="beats">
          {/* 01 — Composed */}
          <section className="beat beat--hero" data-beat aria-labelledby="hero-title">
            <p className="label">
              <b>01</b> &mdash; Composed &middot; Secure messaging for clinicians
            </p>
            <h1 id="hero-title" className="display">
              Medicine moves at the speed of a <em>message.</em>
            </h1>
            <p className="lede">
              Doqto is encrypted messaging built for healthcare teams. Follow
              one message from the ward to the specialist on call, sealed in
              transit and at rest.
            </p>
            <StoreButtons />
            <ul className="hero__note label">
              <li>Free for verified physicians</li>
              <li>HIPAA compliant</li>
              <li>BAA available</li>
            </ul>
          </section>

          {/* 02 — Sealed */}
          <section
            className="beat"
            data-beat
            id={SECTION_IDS.security}
            aria-labelledby="sealed-title"
          >
            <div data-reveal>
              <p className="label">
                <b>02</b> &mdash; Sealed
              </p>
              <h2 id="sealed-title" className="h2">
                Sealed in transit. <em>Sealed at rest.</em>
              </h2>
            </div>
            <p className="body" data-reveal>
              Every connection runs over TLS 1.2 or higher. Message text,
              captions and voice-note transcripts are then encrypted with
              AES-256-GCM before they are written to the database, with a
              separate key for every organisation.
            </p>
            <dl className="spec" data-reveal>
              {SECURITY_FEATURES.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.description}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 03 — Routed */}
          <section
            className="beat"
            data-beat
            id={SECTION_IDS.routed}
            aria-labelledby="routed-title"
          >
            <div data-reveal>
              <p className="label">
                <b>03</b> &mdash; Routed
              </p>
              <h2 id="routed-title" className="h2">
                It knows <em>where to go.</em>
              </h2>
            </div>
            <p className="body" data-reveal>
              Create departments, assign roles, manage invite codes. Built for
              clinics, hospitals, and health networks, so the right person is
              one search away at two in the morning.
            </p>
            <ul className="wards" data-reveal aria-label="Departments">
              {SPECIALTIES.map((name) => (
                <li key={name} data-on={name === DESTINATION}>
                  {name}
                </li>
              ))}
            </ul>
            <ul className="rows" data-reveal aria-label="Organization sizes">
              {AUDIENCES.map((item) => (
                <li key={item.title}>
                  <span>{item.title}</span>
                  <span className="label">{item.size}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 04 — Delivered */}
          <section
            className="beat"
            data-beat
            id={SECTION_IDS.delivered}
            aria-labelledby="delivered-title"
          >
            <div data-reveal>
              <p className="label">
                <b>04</b> &mdash; Delivered
              </p>
              <h2 id="delivered-title" className="h2">
                Delivered while it <em>still matters.</em>
              </h2>
            </div>
            <p className="body" data-reveal>
              Instant delivery with read receipts, typing indicators, and
              online presence, all over encrypted channels. You know it
              arrived, and you know when it was read.
            </p>
            <ul className="rows" data-reveal aria-label="Receipts for this message">
              {RECEIPTS.map((item, i) => (
                <li key={item.label} data-on={i === 1}>
                  <span>{item.label}</span>
                  <span className="label">{item.time}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 05 — Heard */}
          <section
            className="beat"
            data-beat
            id={SECTION_IDS.heard}
            aria-labelledby="heard-title"
          >
            <div data-reveal>
              <p className="label">
                <b>05</b> &mdash; Heard
              </p>
              <h2 id="heard-title" className="h2">
                Spoken once. <em>Read anywhere.</em>
              </h2>
            </div>
            <p className="body" data-reveal>
              Send encrypted voice messages with waveform visualization and
              automatic speech-to-text transcription. Listen in the corridor,
              or read it in a room where you can&rsquo;t.
            </p>
          </section>

          {/* 06 — Gone */}
          <section
            className="beat"
            data-beat
            id={SECTION_IDS.gone}
            aria-labelledby="gone-title"
          >
            <div data-reveal>
              <p className="label">
                <b>06</b> &mdash; Gone
              </p>
              <h2 id="gone-title" className="h2">
                And then it&rsquo;s <em>gone.</em>
              </h2>
            </div>
            <p className="body" data-reveal>
              Configurable auto-delete for sensitive discussions. Set
              retention policies that match your compliance requirements.
            </p>
            <ul className="rows" data-reveal aria-label="Disappearing message timers">
              {DISAPPEAR_OPTIONS.map((option) => (
                <li key={option} data-on={option === "24 hours"}>
                  <span>{option}</span>
                  <span className="label">
                    {option === "24 hours" ? "This message" : ""}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div
          className="stage"
          ref={stageRef}
          data-tick="1"
          data-playing="false"
          role="img"
          aria-label={`The Doqto app. A voice note from ${MESSAGE.from} to ${MESSAGE.to}: ${MESSAGE.text}`}
        >
          <div className="stage__pin">
            <p className="stage__cap label">
              <b>
                {pad(active + 1)} / {pad(BEATS.length)} &middot; {beat.state}
              </b>
              <span>{beat.detail}</span>
            </p>

            <div className="phone">
              <div className="phone__body">
                <div className="phone__screen">
                  <div className="phone__status">
                    <span>2:14</span>
                    <i />
                  </div>

                  <div className="phone__views">
                    {/* Chat thread */}
                    <div className="view">
                      <div className="view__head">
                        <svg viewBox="0 0 24 24">
                          <path d="M15 5l-7 7 7 7" />
                        </svg>
                        <span className="avatar">PN</span>
                        <span>
                          Dr. Priya Nair
                          <small>Nephrology &middot; on call</small>
                        </span>
                      </div>

                      <div className="thread">
                        <div className="thread__shift">
                          <div className="thread__old">
                            <span className="day">Today</span>
                            <div className="bubble bubble--in">
                              Renal panel for bed 14 is back.
                              <div className="bubble__meta">02:09</div>
                            </div>
                            <div className="bubble bubble--out">
                              Thanks. Repeating the potassium now.
                              <div className="bubble__meta">
                                02:10 <Ticks read />
                              </div>
                            </div>
                          </div>

                          <div className="bubble bubble--out voice" ref={voiceRef}>
                            <div className="voice__body">
                              <div className="voice__plain">
                                <div className="voice__row">
                                  <span className="voice__play">
                                    <svg viewBox="0 0 24 24">
                                      <path d="M7 4.5v15l13-7.5z" />
                                    </svg>
                                    <svg viewBox="0 0 24 24">
                                      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
                                    </svg>
                                  </span>
                                  <div className="voice__wave">
                                    {["bars", "bars bars--played"].map((cls) => (
                                      <div className={cls} key={cls}>
                                        {WAVE.map((h, i) => (
                                          <span key={i} style={{ "--h": h } as React.CSSProperties} />
                                        ))}
                                      </div>
                                    ))}
                                  </div>
                                  <span className="voice__dur">0:14</span>
                                </div>
                                <p className="voice__text">{MESSAGE.text}</p>
                              </div>
                              <div className="voice__cipher">{CIPHER}</div>
                            </div>
                            <div className="bubble__meta">
                              02:14 <Ticks />
                            </div>
                          </div>
                        </div>

                        <div className="bubble bubble--in reply" ref={replyRef}>
                          Seen. With you in five.
                          <div className="bubble__meta">02:15</div>
                        </div>
                      </div>

                      <div className="composer">
                        <svg viewBox="0 0 24 24">
                          <path d="M12 5v14M5 12h14" />
                        </svg>
                        <span>Message</span>
                        <svg viewBox="0 0 24 24">
                          <rect x="9" y="3" width="6" height="11" rx="3" />
                          <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
                        </svg>
                      </div>

                      <div className="rec">
                        <div className="rec__wave">
                          <div className="bars">
                            {REC_WAVE.map((h, i) => (
                              <span key={i} style={{ "--h": h, "--i": i } as React.CSSProperties} />
                            ))}
                          </div>
                        </div>
                        <span className="rec__time">0:14</span>
                        <span className="rec__stop" />
                        <span className="rec__cancel">Cancel</span>
                      </div>
                    </div>

                    {/* My Network */}
                    <div className="view view--network">
                      <div className="view__head">
                        My Network
                        <svg viewBox="0 0 24 24">
                          <circle cx="11" cy="11" r="6.5" />
                          <path d="M16 16l4.5 4.5" />
                        </svg>
                      </div>
                      <p className="net__label">On call tonight</p>
                      {NETWORK.map((d) => (
                        <div
                          className="net__row"
                          key={d.initials}
                          data-on={d.on === true}
                          style={{ "--c": d.c } as React.CSSProperties}
                        >
                          <span className="avatar">{d.initials}</span>
                          <span>
                            {d.name}
                            <small>{d.role}</small>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
