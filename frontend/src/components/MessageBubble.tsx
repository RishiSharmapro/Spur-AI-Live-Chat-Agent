import type { Message } from "../types/chat";

type Props = {
    message: Message;
};

export default function MessageBubble({ message }: Props) {
    const isUser = message.sender === "USER";

    return (
        <div
            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
        >
            <div
                className={`max-w-[75%] rounded-2xl px-4 py-3 shadow-sm whitespace-pre-wrap
                            ${isUser ? "bg-black text-white": "bg-white border"}
                            `}
            >
                {message.text}
            </div>
        </div>
    );
}