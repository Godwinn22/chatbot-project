import { useState } from "react";
import { ChatInput } from "./components/ChatInput";
import { ChatMessages } from "./components/ChatMessages";
import "./App.css";

function App() {
    const [chatMessages, setChatMessages] = useState([
        { message: "Hello Chatbot", sender: "user", id: "id1" },
        {
            message: "Hello How Can I Help You?",
            sender: "robot",
            id: "id2",
        },
        {
            message: "What's today's date",
            sender: "user",
            id: "id3",
        },
        {
            message: "Today is January 12",
            sender: "robot",
            id: "id4",
        },
    ]);
    // const chatMessages = array[0]; // state variable, the current data
    // const setChatMessages = array[1]; // function to update the state
    return (
        <div className="chatbot-app">
            <ChatMessages chatMessages={chatMessages} />
            <ChatInput
                chatMessages={chatMessages}
                setChatMessages={setChatMessages}
            />
        </div>
    );
}

export default App;
