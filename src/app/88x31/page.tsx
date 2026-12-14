import type { Metadata } from "next";
import styles from "@/app/style/modules/pages/88x31.module.css";

export const metadata: Metadata = {
  title: "88x31 - userbyte.xyz",
  description: "88x31 badge info",
};

export default function Badge88x31Page() {
  return (
    <div className={styles.main}>
      <div className="container">
        <p>
          wanna get your 88x31 added to my site?{" "}
          <a href="/contact">just contact me! :)</a>
        </p>
        <hr />
        <p>wanna add mine?</p>
        <span>
          <a
            href="https://userbyte.xyz/img/88x31/userbyte.webp"
            target="_blank"
            title="userbyte.xyz"
            download="userbyte-88x31.webp"
          >
            <img
              alt="userbyte.xyz"
              width="88"
              height="31"
              src="https://userbyte.xyz/img/88x31/userbyte.webp"
            />
          </a>
          <sub>
            &lt;--- click to download (yes its a webp, convert if that really
            bothers you i guess)
          </sub>
        </span>
        <p>
          alteratively heres some html to source it directly from this site:
        </p>
        <code>
          &lt;a href="https://userbyte.xyz/" target="_blank"
          title="userbyte.xyz"&gt;&lt;img alt="userbyte.xyz" width="88"
          height="31" src="https://userbyte.xyz/img/88x31/userbyte.webp"
          /&gt;&lt;/a&gt;
        </code>
      </div>
    </div>
  );
}
