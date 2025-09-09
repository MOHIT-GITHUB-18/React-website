// components/PageWrapper.jsx
import { motion } from "framer-motion";
import React from "react";

const variants = {
  hidden: { y: 50, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.15,
      duration: 0.1,
      ease: "easeOut",
    },
  }),
  exit: (i) => ({
    y: -50,
    opacity: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.1,
      ease: "easeIn",
    },
  }),
};

export default function PageWrapper({ children }) {
  const items = React.Children.toArray(children);

  return (
    <div className="overflow-hidden">
      {items.map((child, i) => (
        <motion.div
          key={i}
          custom={i}
          variants={variants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}
