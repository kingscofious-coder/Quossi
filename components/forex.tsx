import React from "react";
import { Card, QuestionComponent } from "./question-component";

export const forexCard: Card = {
  description: "Foreign Exchange",
  title: "FX",
  market: "forex",
  src: "/photo_2026-01-04_16-06-57.jpg",
  ctaText: "Select",
  ctaLink: "https://ui.aceternity.com/templates",
  questions: [
    "What strategy would you choose for automation? (An already backtested strategy or a manually defined strategy)",
    "What is your risk-to-reward ratio?",
    "What is your stop loss in pips? (Include minimum and maximum stop loss)",
    "What are your risk limits? (Daily loss limit, weekly drawdown limit, consecutive loss pause)",
    "What are your no-trade rules? (Trading sessions to avoid, whether to avoid high-impact news)"
  ],
  coins: 12,
  content: (card: Card, setActive: (active: Card | boolean | null) => void) => (
    <QuestionComponent card={card} setActive={setActive} />
  ),
};
