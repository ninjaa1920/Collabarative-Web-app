import React from "react";

export default function MessageInput({
  input,
  setInput,
  sendTestMessage,
  fileInputRef,
  handleFileUpload,
}) {
  return (
    <div className="p-5 bg-[#140A28] border-t border-[#2D1B4E]">
      <div className="flex items-center gap-3 bg-[#24123D] rounded-2xl px-4 py-3">

        {/* Hidden File Input */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileUpload}
          className="hidden"
        />

        {/* Upload Button */}
        <button
          onClick={() => fileInputRef.current.click()}
          className="text-2xl hover:scale-110 transition"
          title="Upload File"
        >
          📎
        </button>

        {/* Message Box */}
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          accept="image/*,.pdf,audio/*"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              sendTestMessage();
            }
          }}
          placeholder="Type your message..."
          className="flex-1 bg-transparent outline-none text-white placeholder:text-gray-400"
        />

        {/* Send Button */}
        <button
          onClick={sendTestMessage}
          className="bg-violet-600 hover:bg-violet-500 text-white px-5 py-2 rounded-xl transition"
        >
          Send
        </button>
      </div>
    </div>
  );
}