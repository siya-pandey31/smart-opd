import { useState } from "react";

function Chatbot() {
  const [messages, setMessages] = useState([
    { text: "Hi 👋 How can I help you?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const [open, setOpen] = useState(false);

  // Rule-based responses
  const getResponse = (msg) => {
    msg = msg.toLowerCase();

    if (msg.includes("book")) {
      return "You can book an appointment using the form on the dashboard.";
    } else if (msg.includes("doctor")) {
      return "Available doctors: Dr Sharma, Dr Mehta, Dr Singh.";
    } else if (msg.includes("time") || msg.includes("slot")) {
      return "Available slots: 10 AM, 11 AM, 12 PM, 2 PM.";
    } else if (msg.includes("token")) {
      return "Token is generated automatically after booking.";
    } else if (msg.includes("help")) {
      return "You can ask about booking, doctors, slots, or tokens.";
    } else {
      return "Sorry, I didn't understand. Try asking about booking or doctors.";
    }
  };

  const sendMessage = () => {
    if (!input) return;

    const userMsg = { text: input, sender: "user" };
    const botMsg = { text: getResponse(input), sender: "bot" };

    setMessages([...messages, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg"
      >
        💬
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-6 w-80 bg-white rounded-xl shadow-xl flex flex-col">
          
          {/* Header */}
          <div className="bg-blue-600 text-white p-3 rounded-t-xl">
            Smart OPD Bot
          </div>

          {/* Messages */}
          <div className="p-3 h-64 overflow-y-auto">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`mb-2 ${
                  m.sender === "user" ? "text-right" : "text-left"
                }`}
              >
                <span
                  className={`inline-block px-3 py-2 rounded-lg ${
                    m.sender === "user"
                      ? "bg-blue-500 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  {m.text}
                </span>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="flex border-t">
            <input
              className="flex-1 p-2 outline-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
            />
            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white px-4"
            >
              Send
            </button>
          </div>

        </div>
      )}
    </>
  );
}

export default Chatbot;