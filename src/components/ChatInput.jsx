import { useState } from "react";
import { Chatbot } from "supersimpledev";
import "./ChatInput.css";

export function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState("");
    function saveInputText(e) {
        // function to save input text
        setInputText(e.target.value);
    }
    function sendMessage() {
        // function to send message
        const newChatMessages = [
            ...chatMessages,
            {
                message: inputText,
                sender: "user",
                id: crypto.randomUUID(),
            },
        ];
        setChatMessages(newChatMessages);
        const response = Chatbot.getResponse(inputText);
        setChatMessages([
            ...newChatMessages,
            {
                message: response,
                sender: "robot",
                id: crypto.randomUUID(),
            },
        ]);
        setInputText("");
    }
    function handleKeyDown(e) {
        if (e.key === "Enter") {
            sendMessage();
        } else if (e.key === "Escape") {
            setInputText("");
        }
    }
    return (
        <div className="chat-input-container">
            <input
                className="chat-input"
                type="text"
                placeholder="Type your message..."
                onChange={saveInputText}
                value={inputText}
                onKeyDown={handleKeyDown}
            />
            <button onClick={sendMessage} className="send-btn">
                Send
            </button>
        </div>
    );
}