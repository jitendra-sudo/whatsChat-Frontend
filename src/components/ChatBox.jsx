import React, { useState } from "react";
import TagInput from "./TagInput";
import { addSuggestion } from "../features/tagsSlice";
import { useDispatch } from "react-redux";

export default function ChatBox() {
  const [newSuggestion, setNewSuggestion] = useState("");
  const dispatch = useDispatch();

  const submitNewSuggestion = () => {
    if (newSuggestion.trim() === "") return;
    dispatch(addSuggestion(newSuggestion));
    setNewSuggestion("");
  };

  return (
    <div className="
      flex flex-col
      md:flex-row 
      gap-6 
      w-full 
      max-w-6xl 
      mx-auto
      p-4
    ">
      <div className="
        w-full 
        md:w-1/2
        bg-white 
        shadow-lg 
        rounded-xl
      ">
        <h2 className="
          text-lg 
          md:text-xl 
          font-bold 
          p-4 
          text-gray-700
        ">
          Chat — WhatsApp Style Tagging
        </h2>

        <TagInput />
      </div>

      <div className="
        w-full 
        md:w-1/2 
        relative
      ">
        <div className="
          p-4 
          bg-gray-900 
          text-white 
          rounded-xl 
          border 
          md:absolute
          bottom-4
          w-full
          border-gray-700
        ">
          <h3 className="
            text-md 
            sm:text-lg 
            md:text-xl 
            font-bold 
            mb-3
          ">
            Add New Suggestion
          </h3>

          <div className="
            flex 
            flex-col
            sm:flex-row 
            gap-3
          ">
            <input
              value={newSuggestion}
              onChange={(e) => setNewSuggestion(e.target.value)}
              placeholder="Add new suggestion"
              className="
                p-2 
                flex-1 
                bg-gray-800 
                border 
                border-gray-700 
                rounded-lg 
                outline-none
              "
            />

            <button
              onClick={submitNewSuggestion}
              className="
                px-6 
                py-2
                bg-blue-600 
                rounded-lg 
                font-medium 
                hover:bg-blue-700 
                transition
                w-full
                sm:w-auto
              "
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
