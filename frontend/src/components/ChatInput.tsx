import { useState } from "react";

type Props = {
    onSend: (message: string) => void;
    disabled: boolean;
};

export default function ChatInput({ onSend, disabled }: Props) {
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input.trim()) return;

        onSend(input);
        setInput("");
    };

    return (
        <div className="bg-white p-4">
            <div className="flex gap-2">
                <input
                    value={input}
                    disabled={disabled}
                    onChange={(e) =>
                        setInput(e.target.value)
                    }
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            handleSend();
                        }
                    }}
                    placeholder="Ask about shipping, returns..."
                    className="flex-1 border rounded-xl px-4 py-3 outline-none"
                />

                <button 
                    onClick={handleSend}
                    disabled={disabled}
                    className="bg-black text-white px-5 rounded-xl disabled:opacity-50"
                >
                    Send
                </button>
            </div>
        </div>
    );
}