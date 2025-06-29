"use client";
import React, { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { motion } from "motion/react";
import { cn } from "../../lib/utils";

export const StickyScroll = ({
  content,
  contentClassName,
}: {
  content: {
    title: string;
    description: string;
    content?: React.ReactNode | any;
  }[];
  contentClassName?: string;
}) => {
  const [activeCard, setActiveCard] = React.useState(0);
  const ref = useRef<any>(null);
  // listen to the window scroll, not the inner box:
  const { scrollYProgress } = useScroll({
    offset: ["start start", "end start"],
  });
  const cardLength = content.length;

   useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // evenly slice the scroll‐range [0,1] into `cardLength` bins:
      const idx = Math.min(
        Math.floor(latest * cardLength),
        cardLength - 1
      );
      setActiveCard(idx);
  });

  const backgroundColors = [
    "#0f172a", // slate-900
    "#000000", // black
    "#171717", // neutral-900
  ];
  // const linearGradients = [
  //   "linear-gradient(to bottom right, #06b6d4, #10b981)", // cyan-500 to emerald-500
  //   "linear-gradient(to bottom right, #ec4899, #6366f1)", // pink-500 to indigo-500
    
  // "linear-gradient(to bottom right, #f97316, #eab308)", // orange-500 to yellow-500
  // ];
  const images = [
    '/1.jpg',
    '/2.jpg',
    '/3.jpg'
    
  ]

  const [backgroundImage, setBackgroundImage] = useState(images[0]);

  useEffect(() => {
    setBackgroundImage(images[activeCard % images.length]);
  }, [activeCard]);

  return (
    <motion.div
      animate={{
        backgroundColor: backgroundColors[activeCard % backgroundColors.length],
      }}
      // let the page scroll it:
      className="relative flex min-h-screen justify-center space-x-10 rounded-md p-10"
    >
      <div className="div relative flex items-start px-4">
        <div className="max-w-2xl">
          {content.map((item, index) => (
            <div key={item.title + index} className="my-20">
              <motion.h2
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: activeCard === index ? 1 : 0.3,
                }}
                className="text-2xl font-bold text-slate-100"
              >
                {item.title}
              </motion.h2>
              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: activeCard === index ? 1 : 0.3,
                }}
                className="text-kg mt-10 max-w-sm text-slate-300"
              >
                {item.description}
              </motion.p>
            </div>
          ))}
          <div className="h-40" />
        </div>
      </div>
      <div
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className={cn(
          "sticky top-10 hidden h-60 w-80 rounded-md bg-white/30 lg:block",
          contentClassName,
        )}
      >
        {content[activeCard].content ?? null}
      </div>
    </motion.div>
  );
};
