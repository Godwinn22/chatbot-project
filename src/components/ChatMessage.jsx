import robotimage from '../assets/robot.png'
import userimage from '../assets/user.png'
import "./ChatMessage.css";

// Chatbot second component
export function ChatMessage({ message, sender }) {
    // props object destructuring in the parameter list
    return (
        <div
            className={
                sender === "user" ? "chat-message-user" : "chat-message-robot"
            }
        >
            {sender === "robot" && (
                <img src={robotimage} className="chat-profile" />
            )}
            <div className="chat-message-text">{message}</div>
            {sender === "user" && (
                <img src={userimage} className="chat-profile" />
            )}
        </div>
    );
}