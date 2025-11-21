let ws;

export const connectWebSocket = (onMessage) => {
  ws = new WebSocket("https://whatschat-auvu.onrender.com");

  ws.onopen = () => console.log("WS Connected");
  ws.onmessage = (msg) => onMessage(JSON.parse(msg.data));
  ws.onclose = () => console.log("WS Disconnected");
};
