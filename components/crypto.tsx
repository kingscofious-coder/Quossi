import React from "react";
import { Card, QuestionComponent } from "./question-component";

export const cryptoCard: Card = {
  description: "Cryptocurrency",
  title: "Crypto",
  market: "Crypto",
  src: "/photo_2026-01-04_16-06-48.jpg",
  ctaText: "Select",
  ctaLink: "https://ui.aceternity.com/templates",
  questions: [], // Placeholder for now
  coins: 12,
  content: (card: Card, setActive: (active: Card | boolean | null) => void) => (
    <QuestionComponent card={card} setActive={setActive} />
  ),
};
