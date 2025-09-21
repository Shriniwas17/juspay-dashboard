import React from "react";
import { motion } from "framer-motion";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      {/* Animated Gradient Blobs */}
      <motion.div
        className="blob blob-green"
        animate={{ y: [0, -20, 0], opacity: [0.6, 0.8, 0.6] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <motion.div
        className="blob blob-purple"
        animate={{ y: [0, 20, 0], opacity: [0.6, 0.8, 0.6] }}
        transition={{ duration: 10, repeat: Infinity }}
      />

      {/* Grid Background */}
      <div className="grid-bg"></div>

      {/* Assignment Tag */}
      <motion.span
        className="tag"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        ASSIGNMENT
      </motion.span>

      {/* Title */}
      <motion.h1
        className="title"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
      >
        UI DEVELOPER <br /> ASSIGNMENT
      </motion.h1>

      {/* Company */}
      <motion.p
        className="company"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 1 }}
      >
        COMPANY <br />
        <span>Juspay Technologies Private Limited</span>
      </motion.p>
    </section>
  );
}
