"use client";

import { useState } from "react";
import { useNav } from "@/lib/nav";
import { TopBar } from "@/components/TopBar";
import { ActionBar, Screen } from "@/components/ActionBar";
import { ChildStepper } from "@/components/ChildStepper";
import { DiscountMeter } from "@/components/DiscountMeter";
import { Field } from "@/components/Field";
import { MAX_AGE, MAX_CHILDREN, MIN_AGE, ageGroupFor } from "@/lib/data";
import { useBooking, type Child } from "@/lib/booking";
import { useStepGuard } from "@/lib/useStepGuard";

const ORDINAL = ["1st", "2nd", "3rd", "4th", "5th"];

export default function ChildrenStep() {
  const go = useNav();
  const { booking, update } = useBooking();
  const [tried, setTried] = useState(false);
  const show = useStepGuard(!!(booking.season && booking.period && booking.shift && booking.group), "class");
  if (!show) return null;

  const kids = booking.children;
  const setCount = (n: number) => {
    const next = kids.slice(0, n);
    while (next.length < n) next.push({ name: "", age: 6 });
    update({ children: next });
  };
  const setChild = (i: number, patch: Partial<Child>) =>
    update({ children: kids.map((c, j) => (j === i ? { ...c, ...patch } : c)) });

  const unnamed = kids.filter((c) => !c.name.trim()).length;

  const next = () => {
    if (unnamed) {
      setTried(true);
      return;
    }
    go("review");
  };

  return (
    <>
      <TopBar title="Children" step={2} backTo="class" />
      <Screen>
        <div className="stack g6">
          <h1 className="h1">Who’s swimming?</h1>
          <p className="muted">A first name and an age for each child. School and health details come later.</p>
        </div>

        <div className="card row g12">
          <div className="grow stack" style={{ gap: 2 }}>
            <div style={{ fontSize: 17, fontWeight: 800 }}>Children</div>
            <div className="small muted">Up to {MAX_CHILDREN} per booking</div>
          </div>
          <ChildStepper value={kids.length} min={1} max={MAX_CHILDREN} onChange={setCount} lessLabel="One less child" moreLabel="One more child" />
        </div>

        <DiscountMeter count={kids.length} />

        <div className="stack g14">
          {kids.map((c, i) => {
            const g = ageGroupFor(c.age);
            return (
              <div key={i} className="card stack g14 up">
                <p className="eyebrow">{ORDINAL[i]} child</p>
                <Field
                  id={`name-${i}`}
                  label="First name"
                  placeholder="e.g. Sara"
                  autoComplete="off"
                  autoCapitalize="words"
                  enterKeyHint="next"
                  value={c.name}
                  onChange={(e) => setChild(i, { name: e.target.value })}
                  error={tried && !c.name.trim() ? "Add a first name so the coach knows who’s who" : undefined}
                />
                <div className="row g8">
                  <div className="label" style={{ width: 32 }}>
                    Age
                  </div>
                  <ChildStepper size="md" value={c.age} min={MIN_AGE} max={MAX_AGE} onChange={(age) => setChild(i, { age })} lessLabel="Younger" moreLabel="Older" />
                  <div className="grow" />
                  <span className={`pill t-${g.id}`} style={{ padding: "6px 10px", whiteSpace: "nowrap" }}>
                    {g.name} · {g.range}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </Screen>
      <ActionBar>
        <button className="btn btn-primary" onClick={next}>
          {unnamed && tried ? `Add ${unnamed} more name${unnamed > 1 ? "s" : ""}` : "Next: see your price"}
        </button>
      </ActionBar>
    </>
  );
}
