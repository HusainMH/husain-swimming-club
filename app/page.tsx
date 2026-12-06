"use client";

import { useStep } from "@/lib/nav";
import Home from "@/screens/home";
import ClassStep from "@/screens/class";
import ChildrenStep from "@/screens/children";
import ReviewStep from "@/screens/review";
import PayStep from "@/screens/pay";
import Done from "@/screens/done";

const SCREENS = {
  home: Home,
  class: ClassStep,
  children: ChildrenStep,
  review: ReviewStep,
  pay: PayStep,
  done: Done,
};

export default function Page() {
  const Screen = SCREENS[useStep()];
  return <Screen />;
}
