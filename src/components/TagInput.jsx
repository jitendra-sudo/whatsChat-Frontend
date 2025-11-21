import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import {
  searchSuggestions,
  addSelectedTag,
  removeTag,
} from "../features/tagsSlice";

export default function ChatInput() {
  const dispatch = useDispatch();
  const { suggestions, selectedTags } = useSelector((s) => s.tags);

  const [text, setText] = useState("");
  const [messages, setMessages] = useState(() => {
    const save = sessionStorage.getItem("messages");
    return save ? JSON.parse(save) : [];
  });

  const [trigger, setTrigger] = useState(null);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    sessionStorage.setItem("messages", JSON.stringify(messages));
  }, [messages]);

  const handleChange = (e) => {
    const value = e.target.value;
    setText(value);

    const lastChar = value.slice(-1);
    if (lastChar === "@" || lastChar === "#") {
      setTrigger(lastChar);
      setDropdownVisible(true);
      dispatch(searchSuggestions(""));
      return;
    }

    const match = value.match(/[@#][a-zA-Z0-9]*$/);
    if (match) {
      const query = match[0].substring(1);
      dispatch(searchSuggestions(query));
      setDropdownVisible(true);
    } else {
      setDropdownVisible(false);
    }
  };

  const handleSelect = (item) => {
    dispatch(addSelectedTag(item));
    const updatedText = text.replace(/[@#][a-zA-Z0-9]*$/, "");
    setText(updatedText);
    setDropdownVisible(false);
    setTrigger(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Backspace" && text === "" && selectedTags.length > 0) {
      const lastTag = selectedTags[selectedTags.length - 1];
      dispatch(removeTag(lastTag._id));
    }
  };

  const sendMessage = () => {
    if (text.trim() === "" && selectedTags.length === 0) return;

    const msgObj = {
      id: Date.now(),
      text,
      tags: selectedTags,
    };

    setMessages((p) => [...p, msgObj]);
    setText("");
  };
  console.log(messages)
  const handleRemoveTag = (tag) => {
  dispatch(removeTag(tag._id));

  setMessages((prev) =>
    prev.filter((msg) => !msg.tags.some((t) => t._id === tag._id))
  );
};


  return (
    <div className="flex flex-col items-center w-full px-3 md:px-6 py-4">

      {/* Main Container responsive */}
      <div className="
        w-full 
        max-w-3xl 
        bg-gray-900 
        text-white 
        relative 
        rounded-xl 
        shadow-xl 
        p-4
        min-h-[80vh]
        md:min-h-[75vh]
      ">

        <div className="
          mb-2
          h-[45vh] 
          md:h-[55vh] 
          scroll-hide 
          overflow-y-auto 
          rounded-xl 
          p-3 
       
        ">
          {messages.map((msg) => (
            <div key={msg.id} className="mb-2 px-4 py-1 bg-gray-700 rounded-lg">
              <p className="text-sm sm:text-base md:text-lg">{msg.text}</p>

              <div className="flex gap-2 mt-2 flex-wrap">
                {msg.tags.map((t) => (
                  <span
                    key={t._id}
                    className="px-2 py-1 bg-blue-600 rounded-full text-xs sm:text-sm"
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Selected Tags (Responsive Rows) */}
        <div className="flex flex-wrap gap-2">
          <AnimatePresence>
            {selectedTags.map((tag) => (
              <motion.div
                key={tag._id}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="flex items-center gap-2 px-3 py-1 bg-blue-500 rounded-full text-xs sm:text-sm"
              >
                <span>{tag.name}</span>
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="text-white font-bold ml-1 hover:text-red-500"
                >
                  ×
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="
          flex 
          flex-col 
          sm:flex-row 
          gap-3 
          items-center 
          absolute 
          bottom-4 
          left-0 
          right-0 
          px-4
        ">
          <div className="relative w-full">

            <input
              ref={inputRef}
              value={text}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="Type a message... use @ or #"
              className="
                w-full 
                p-3 
                bg-gray-800 
                border 
                border-gray-700 
                rounded-xl 
                outline-none
                text-sm sm:text-base
              "
            />

            <AnimatePresence>
              {dropdownVisible && suggestions.length > 0 && (
                <motion.ul
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="
                    absolute 
                    left-0 
                    right-0 
                    bottom-[110%] 
                    bg-gray-800 
                    border 
                    border-gray-700 
                    rounded-xl 
                    max-h-48 
                    overflow-y-auto 
                    z-20
                    text-sm 
                  "
                >
                  {suggestions.map((item) => (
                    <motion.li
                      key={item._id}
                      whileHover={{ backgroundColor: "#1f2937" }}
                      onClick={() => handleSelect(item)}
                      className="
                        p-3 
                        cursor-pointer 
                        border-b 
                        border-gray-700 
                        last:border-b-0
                        text-sm sm:text-base
                      "
                    >
                      {item.name}
                    </motion.li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={sendMessage}
            className="
              px-6 
              py-3 
              bg-green-600 
              rounded-lg 
              w-full 
              sm:w-auto 
              text-sm sm:text-base
            "
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
