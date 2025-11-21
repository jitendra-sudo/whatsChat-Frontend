import React, { useEffect } from "react";
import ChatBox from "./components/ChatBox";
import { useDispatch } from "react-redux";
import { connectWebSocket } from "./websocket";
import { addSuggestion } from "./features/tagsSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    connectWebSocket((msg) => {
      if (msg.type === "new_suggestion") {
        dispatch(addSuggestion(msg.payload));
      }
    });
  }, []);

  return (
    <div className="min-h-screen border-2 bg-gray-300 flex items-center justify-center p-4">
      <ChatBox />
    </div>
  );
}

export default App;
