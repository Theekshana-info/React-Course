import { useState, } from 'react'
import { Chatbot } from 'supersimpledev'
import './ChatInput.css';


export function ChatInput({ chatMessages, setChatMessages }) {
    const [inputText, setInputText] = useState("");

    function saveInputText(event) {
        setInputText(event.target.value);
    }

    function sendMessage() {
        const newChatMessages = [
            ...chatMessages,
            {
                message: inputText,
                sender: "user",
                id: crypto.randomUUID()
            }]

        setChatMessages(newChatMessages);

        const respond = Chatbot.getResponse(inputText);
        setChatMessages([
            ...newChatMessages,
            {
                message: respond,
                sender: "robot",
                id: crypto.randomUUID()
            }]
        );


        setInputText("")
    }

    function clearInputText(event) {
        event.key === "Enter" && sendMessage();
        event.key === "Escape" && setInputText("")
    };

    return (
        <div className="chat-input-cont">
            <input
                placeholder="Write the message"
                size="30"
                onChange={saveInputText}
                value={inputText}
                onKeyDown={clearInputText}
                className="chat-input"
            />
            <button
                onClick={sendMessage}
                className="send-button"
            >Send</button>
        </div>
    );
}