import { useState } from "react";
import call from "./assets/chibi/call.webp";
import cheer from "./assets/chibi/cheer.webp";
import inspect from "./assets/chibi/inspect.webp";
import laptop from "./assets/chibi/laptop.webp";
import present from "./assets/chibi/present.webp";
import think from "./assets/chibi/think.webp";
import wave from "./assets/chibi/wave.webp";
import write from "./assets/chibi/write.webp";
import { greetings } from "./data";

const poses = { call, cheer, inspect, laptop, present, think, wave, write };
export type Pose = keyof typeof poses;

// A chibi that peeks up from behind the line below it when it scrolls into view.
export function Peek({ pose }: { pose: Pose }) {
  return (
    <div className="peek" data-scroll-motion>
      <img src={poses[pose]} alt="" />
    </div>
  );
}

// The chibi at the top of the page. Each click changes the pose and the greeting.
export function Hello() {
  const [count, setCount] = useState(0);
  const current = count % greetings.length;

  return (
    <div className="hello">
      <p className="bubble" aria-live="polite">
        <span key={count}>{greetings[current].text}</span>
      </p>
      <button type="button" className="chibi" aria-label="Say hi to Jojo" onClick={() => setCount(count + 1)}>
        <span className="chibi-poses" key={count} data-clicked={count > 0}>
          {greetings.map((greeting, index) => (
            <img key={greeting.pose} src={poses[greeting.pose]} alt="" data-current={index === current} />
          ))}
        </span>
        {count > 0 && (
          <span className="hearts" key={`hearts-${count}`} aria-hidden="true">
            {[0, 1, 2].map((heart) => (
              <svg viewBox="0 0 24 22" key={heart}>
                <path d="M12 21C-6 9 2-3 12 5C22-3 30 9 12 21Z" />
              </svg>
            ))}
          </span>
        )}
      </button>
    </div>
  );
}
