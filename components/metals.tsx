import React from "react";
import { Card, QuestionComponent } from "./question-component";

export const metalsCard: Card = {
  description: "Precious Metals",
  title: "Metals",
  market: "metals",
  src: "/photo_2026-01-04_16-06-35.jpg",
  ctaText: "Select",
  ctaLink: "https://ui.aceternity.com/templates",
  questions: [
    "How do you decide the direction or idea you're looking for in a trade? Describe your thought process in your own words.",
    "What do you wait for or study before price becomes interesting? Explain what signals, conditions, or observations you look for first.",
    "What further refines or narrows your setup before you consider entering a trade?",
    "What specific market behavior confirms a valid entry for your trade? Describe exactly what you look for.",
    "What market behavior would completely break your idea? Describe what would make the setup no longer valid.",
    "Which parts of this strategy are flexible or situational? Explain when and why you might bend, skip, or adjust steps.",
    "Are there times or conditions when you would never trade this strategy? Examples include specific sessions, volatility levels, news events, or market environments."
  ],
  coins: 12,
  content: (card: Card, setActive: (active: Card | boolean | null) => void) => (
    <QuestionComponent card={card} setActive={setActive} />
  ),
};
