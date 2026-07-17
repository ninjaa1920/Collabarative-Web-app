import React, { useState } from "react";

export default function ChannelSidebar({
  channels,
  selectedChannel,
  setSelectedChannel,
  createChannel,
  socket,
}) {
  const [search, setSearch] = useState("");

  const filteredChannels = channels.filter((channel) =>
    channel.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-72 bg-[#140A28] border-r border-[#2D1B4E] flex flex-col">

      {/* Header */}
      <div className="p-4 border-b border-[#2D1B4E]">
        <h1 className="!text-3xl !font-bold text-white m-0">
          Channels
        </h1>

        <p className="text-gray-400 text-sm mt-1">
          Organize your discussions
        </p>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search channel..."
          className="mt-3 w-full bg-[#24123d] rounded-lg px-3 py-2 text-sm text-white placeholder:text-gray-500 outline-none"
        />
      </div>

      {/* Channel List */}
      <div className="flex-1 overflow-y-auto p-3">

        <p className="text-xs uppercase tracking-wider text-gray-500 mb-2 px-2">
          Available Channels
        </p>

        {filteredChannels.map((channel) => (
          <button
            key={channel._id}
            onClick={() => {
              setSelectedChannel(channel);
              socket.emit("joinChannel", channel._id);
            }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-2 transition-all duration-200
              ${
                selectedChannel?._id === channel._id
                  ? "bg-violet-600 text-white shadow-lg"
                  : "text-gray-300 hover:bg-[#24123d]"
              }
            `}
          >
            <span className="text-lg">
              {channel.isPrivate ? "🔒" : "#"}
            </span>

            <span className="truncate font-medium">
              {channel.name}
            </span>
          </button>
        ))}

      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[#2D1B4E]">
        <button
          onClick={createChannel}
          className="w-full bg-violet-600 hover:bg-violet-500 text-white py-2.5 rounded-lg font-medium"
        >
          ➕ New Channel
        </button>
      </div>
    </div>
  );
}