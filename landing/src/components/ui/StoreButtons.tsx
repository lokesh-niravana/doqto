import { STORE_LINKS } from "@/lib/constants";

/*
 * The official store badges, unmodified: Apple's from its marketing tools,
 * Google's from the Play badge generator. Both are set to the same height,
 * as each company's guidelines ask.
 */
export default function StoreButtons() {
  return (
    <div className="stores">
      <a className="badge" href={STORE_LINKS.appStore}>
        <img
          src="/badges/app-store.svg"
          alt="Download on the App Store"
          width={144}
          height={48}
          decoding="async"
        />
      </a>
      <a className="badge" href={STORE_LINKS.googlePlay}>
        <img
          src="/badges/google-play.png"
          alt="Get it on Google Play"
          width={161}
          height={48}
          decoding="async"
        />
      </a>
    </div>
  );
}
