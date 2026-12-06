"use client";

import { useNav } from "@/lib/nav";
import { Hero, TeamPhoto } from "@/components/Hero";
import { SeasonCard } from "@/components/SeasonCard";
import { SEASONS } from "@/lib/data";
import { useBooking } from "@/lib/booking";

const FAQ = [
  ["What should my child bring?", "A swimsuit, swim cap, goggles, a towel and a water bottle. We provide kickboards and floats."],
  ["Can I watch the class?", "Yes. Parents can watch from the viewing area beside the pool."],
  ["What if we miss a class?", "Tell us before the class starts and we’ll offer a make-up class in the same month."],
];

export default function Home() {
  const go = useNav();
  const { booking, update } = useBooking();

  const pick = (id: string) => {
    // A new season starts a fresh booking, but keeps the children already entered.
    update({ season: id, shift: null, group: null, ref: null, paidTotal: null });
    go("class");
  };

  return (
    <>
      <Hero />
      <main className="wrap stack g32" style={{ paddingTop: 8, paddingBottom: 40 }}>
        <section className="stack g14 up" aria-labelledby="seasons-h">
          <div className="stack g6">
            <p className="eyebrow">1 · Choose a season</p>
            <h2 id="seasons-h" className="h2">
              When would you like to start?
            </h2>
          </div>
          <div className="stack g10">
            {SEASONS.map((s) => (
              <SeasonCard key={s.id} season={s} onSelect={() => pick(s.id)} />
            ))}
          </div>
          {booking.season && !booking.ref && (
            <p className="small muted">Tap a season to carry on. We kept what you entered.</p>
          )}
        </section>

        <section className="stack g14">
          <p className="eyebrow">Meet the team</p>
          <TeamPhoto />
        </section>

        <section className="stack g14" aria-labelledby="faq-h">
          <h2 id="faq-h" className="h2">
            Questions parents ask
          </h2>
          <div className="faq">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
