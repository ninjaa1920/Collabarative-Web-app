import React from "react";
import MessageCard from "./MessageCard";

export default function MessageList(props) {
  const { messages } = props;

  return (
    <div className="flex-1 overflow-y-auto px-8 py-6 bg-[#0B0618]">

      {messages.length === 0 ? (
        <div className="text-left text-gray-500 mt-20">
          No messages yet.
        </div>
      ) : (
        messages.map((msg) => (
          <MessageCard
            key={msg._id}
            msg={msg}
            summarizePdf={props.summarizePdf}
            setSelectedPdfId={props.setSelectedPdfId}
            setPdfQuestion={props.setPdfQuestion}
            setPdfAnswer={props.setPdfAnswer}
            setShowPdfChat={props.setShowPdfChat}
            deleteMessage={props.deleteMessage}
          />
        ))
      )}

    </div>
  );
}