import React from "react";

export default function ChatHeader({
  selectedChannel,
  summarizeChannel,
  showMembers,
  setShowMembers,
  handleLogout,
}) {
  return (
    <div className="h-16 bg-[#0F172A] border-b border-[#1E293B] flex items-center justify-between px-6">

      {/* Left */}
      <div className="flex flex-col">
        <span className="text-white text-xl font-semibold">
          {selectedChannel
            ? `${selectedChannel.isPrivate ? "🔒" : "#"} ${selectedChannel.name}`
            : "Select a Channel"}
        </span>

        <span className="text-xs text-gray-400">
          Real-time collaboration
        </span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">

        {selectedChannel && (
          <button
            onClick={summarizeChannel}
            className="px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm transition"
          >
            AI Summary
          </button>
        )}

        {selectedChannel?.isPrivate && (
          <button
            onClick={() => setShowMembers(!showMembers)}
            className="px-4 py-2 rounded-lg bg-[#1E293B] hover:bg-[#334155] text-white text-sm transition"
          >
            Members
          </button>
        )}

        <button
          onClick={handleLogout}
          className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white text-sm transition"
        >
          Logout
        </button>

      </div>
    </div>
  );
}