"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { useRouter } from "next/navigation";
import { Card } from "./question-component";
import { forexCard } from "./forex";
import { metalsCard } from "./metals";
import { cryptoCard } from "./crypto";

export const CloseIcon = () => {
  return (
    <motion.svg
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.05,
        },
      }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-black"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M18 6l-12 12" />
      <path d="M6 6l12 12" />
    </motion.svg>
  );
};

export const BackIcon = () => {
  return (
    <motion.svg
      initial={{
        opacity: 0,
      }}
      animate={{
        opacity: 1,
      }}
      exit={{
        opacity: 0,
        transition: {
          duration: 0.05,
        },
      }}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4 text-black"
    >
      <path stroke="none" d="M0 0h24v24H0z" fill="none" />
      <path d="M15 6l-6 6l6 6" />
    </motion.svg>
  );
};

const cards: Card[] = [forexCard, metalsCard, cryptoCard];

export function ExpandableCardDemo() {
  const router = useRouter();
  const [active, setActive] = useState<Card | boolean | null>(null);
  const [selectedInstruments, setSelectedInstruments] = useState<{ [key: string]: string[] }>({
    FX: [],
    Metals: [],
    Crypto: []
  });
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  const totalSelected = Object.values(selectedInstruments).reduce((sum, arr) => sum + arr.length, 0);

  const handleInstrumentToggle = (market: string, instrument: string) => {
    setSelectedInstruments(prev => {
      const current = prev[market] || [];
      if (current.includes(instrument)) {
        return { ...prev, [market]: current.filter(i => i !== instrument) };
      } else if (totalSelected < 3) {
        return { ...prev, [market]: [...current, instrument] };
      }
      return prev;
    });
  };

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setActive(false);
      }
    }

    if (active && typeof active === "object") {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <div className="h-full bg-black relative overflow-hidden flex flex-col">

      <div className="relative z-10 flex-1 flex flex-col justify-center px-4 py-4">
        <AnimatePresence>
          {active && typeof active === "object" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm h-full w-full z-20"
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {active && typeof active === "object" ? (
            <div className="fixed inset-0 grid place-items-center z-[100] px-4">
              <motion.button
                key={`back-${active.title}-${id}`}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.05 } }}
                className="flex absolute top-4 left-4 items-center justify-center bg-white/20 backdrop-blur-md rounded-full h-12 w-12 border border-white/30 hover:bg-white/30 transition-colors shadow-lg"
                onClick={() => setActive(null)}
              >
                <BackIcon />
              </motion.button>
              <motion.button
                key={`button-${active.title}-${id}`}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.05 } }}
                className="flex absolute top-4 right-4 lg:hidden items-center justify-center bg-white/20 backdrop-blur-md rounded-full h-12 w-12 border border-white/30 hover:bg-white/30 transition-colors shadow-lg"
                onClick={() => setActive(null)}
              >
                <CloseIcon />
              </motion.button>
              <motion.div
                layoutId={`card-${active.title}-${id}`}
                ref={ref}

                transition={{ duration: 0.4, ease: "easeOut" }}
                className="w-full max-w-[95vw] sm:max-w-[550px] h-auto md:h-fit md:max-h-[95%] max-h-[90vh] flex flex-col bg-gradient-to-br from-black via-gray-900 to-black backdrop-blur-xl rounded-3xl overflow-hidden shadow-2xl shadow-yellow-400/20 border border-yellow-400/80"
              >
                <div className="flex-1 overflow-y-auto">
                  <div className="p-8">
                    <div className="flex justify-center items-center mb-8">
                      <img
                        src={active.src}
                        alt={`${active.title} Logo`}
                        className="w-20 h-20 rounded-full object-cover shadow-xl border-4 border-white"
                      />
                    </div>
                    <div className="text-center mb-4">
                      <motion.h3
                        layoutId={`title-${active.title}-${id}`}
                        className="font-bold text-3xl text-yellow-400 mb-3"
                      >
                        {active.title}
                      </motion.h3>
                      <motion.p
                        layoutId={`description-${active.description}-${id}`}
                        className="text-white text-xl leading-relaxed"
                      >
                        {active.description}
                      </motion.p>
                    </div>
                    <motion.div
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-white text-base flex flex-col items-start gap-4"
                    >
                      {active.content(active, setActive)}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : null}
        </AnimatePresence>

        <ul className="w-full grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-2 px-2 md:gap-4 md:px-4">
          {cards.map((card) => (
            <motion.div
              layoutId={`card-${card.title}-${id}`}
              key={`card-${card.title}-${id}`}
              onClick={() => router.push(`/${card.market.toLowerCase()}`)}
              className="p-3 md:p-6 flex flex-col justify-center items-center bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg hover:bg-white/20 hover:shadow-2xl hover:scale-105 transition-all duration-500 rounded-2xl cursor-pointer border border-white/20 shadow-xl group"
            >
              <div className="flex flex-col items-center gap-3">
                <motion.img
                  layoutId={`image-${card.title}-${id}`}
                  src={card.src}
                  alt={`${card.title} Logo`}
                  className="w-16 h-16 rounded-full object-cover shadow-xl border-2 border-white/50 transition-shadow duration-300"
                />
                <div className="text-center">
                  <motion.h3
                    layoutId={`title-${card.title}-${id}`}
                    className="font-bold text-lg text-white mb-2 group-hover:text-yellow-300 transition-colors duration-300"
                  >
                    {card.title}
                  </motion.h3>
                  <motion.p
                    layoutId={`description-${card.description}-${id}`}
                    className="text-gray-300 text-sm leading-relaxed group-hover:text-white transition-colors duration-300"
                  >
                    {card.description}
                  </motion.p>
                </div>
              </div>
            </motion.div>
          ))}
        </ul>
      </div>
    </div>
  );
}
