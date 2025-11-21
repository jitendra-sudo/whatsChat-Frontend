import React from "react";
import { motion } from "framer-motion";

export default function SuggestionsList({ suggestions, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="absolute left-0 right-0 bg-white shadow-md rounded-lg mt-1 z-50 border"
    >
      {suggestions.map((item) => (
        <div
          key={item._id}
          className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-gray-700"
          onClick={() => onSelect(item)}
        >
          {item.name}
        </div>
      ))}
    </motion.div>
  );
}
