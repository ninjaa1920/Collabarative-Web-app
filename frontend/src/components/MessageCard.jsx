import React from "react";

export default function MessageCard({
  msg,
  summarizePdf,
  setSelectedPdfId,
  setPdfQuestion,
  setPdfAnswer,
  setShowPdfChat,
  deleteMessage,
}) {
  const isMe = msg.sender?._id === localStorage.getItem("userId");

  return (
    <div className="flex gap-4 py-4 px-2 hover:bg-[#18122B] transition rounded-xl">

      {/* Avatar */}
      <div className="w-11 h-11 rounded-full bg-violet-600 flex items-center justify-center font-bold text-white shrink-0">
        {(msg.sender?.name || "U").charAt(0).toUpperCase()}
      </div>

      {/* Content */}
      <div className="flex-1">

        {/* Name + Time */}
        <div className="flex items-left gap-3 mb-1">
          <span className="font-semibold text-white">
            {isMe ? "You" : msg.sender?.name}
          </span>


          <span className="text-xs text-gray-400">
            {new Date(msg.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
          {isMe&&!msg.isDeleted&&(
            <button
               onClick={()=>deleteMessage(msg._id)}
               className="ml-2 text-red-400 hover:text-red-300 text-sm"

            >
              🗑️
            </button>
          )}
        </div>
        {msg.isDeleted&&(
          <p
            className="italic text-gray-500 text-left"
          >
            This message was deleted.
          </p>
        )}

        {/* Text Message */}
        {!msg.fileUrl &&(
          <p
            className="text-gray-200 break-words text-left"
          >
            {msg.content}
          </p>
        )}

        {/* Image */}
        {!msg.isDeleted&&msg.fileUrl && msg.fileType?.startsWith("image/") && (
          <img
            src={`http://localhost:5000${msg.fileUrl}`}
            alt={msg.fileName}
            className="mt-3 rounded-xl max-w-md shadow-lg"
          />
        )}

        {/* PDF */}
        {!msg.isDeleted&&msg.fileUrl &&
           msg.fileType === "application/pdf" && (
            <div className="mt-3 bg-[#24123D] border border-[#342055] rounded-xl p-4 w-fit">

              <div className="text-lg mb-2">📄</div>

              <div className="font-semibold text-white">
                {msg.fileName}
              </div>

              <div className="text-sm text-gray-400 mb-4">
                PDF Document
              </div>

              <div className="flex gap-2">

                <a
                  href={`http://localhost:5000${msg.fileUrl}`}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded-lg text-sm"
                >
                  Open
                </a>

                <button
                  onClick={() => summarizePdf(msg._id)}
                  className="bg-violet-600 hover:bg-violet-500 text-white px-3 py-1 rounded-lg text-sm"
                >
                  Summarize
                </button>

                <button
                  onClick={() => {
                    setSelectedPdfId(msg._id);
                    setPdfQuestion("");
                    setPdfAnswer("");
                    setShowPdfChat(true);
                  }}
                  className="bg-green-600 hover:bg-green-500 text-white px-3 py-1 rounded-lg text-sm"
                >
                  Ask AI
                </button>

              </div>

            </div>
          )}
          {/* Audio */}
          {!msg.isDeleted&&msg.fileUrl && msg.fileType?.startsWith("audio/") && (
            <div className="mt-3 bg-[#24123D] border border-[#342055] rounded-xl p-4 w-fit max-w-md">

              <div className="text-lg mb-2">🎵</div>

                <div className="font-semibold text-white mb-3">
                  {msg.fileName}
                </div>

              <audio controls className="w-full">
              <source
                src={`http://localhost:5000${msg.fileUrl}`}
                type={msg.fileType}
              />
                Your browser does not support audio playback.
              </audio>

            <div className="flex flex-wrap gap-2 mt-4">

              <a
                href={`http://localhost:5000${msg.fileUrl}`}
                target="_blank"
                rel="noreferrer"
                className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded-lg text-sm"
              >
                ▶️ Open
              </a>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}