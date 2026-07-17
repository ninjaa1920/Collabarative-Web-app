import React from "react";
import logo from "../assets/Nebula.png"

export default function WorkspaceSidebar({
  workspaces,
  selectedWorkspace,
  fetchChannels,
  createWorkspace,
  inviteUser,
}) {
  return (
    <div className="w-20 bg-[#0B0618] border-r border-[#2D1B4E] flex flex-col items-center py-5">

      {/* App Logo */}
    <img
      src={logo}
      alt="Nebula Logo"
      className="w-12 h-12 rounded-xl object-cover"
    />

      <div className="w-10 border-t border-[#2D1B4E] my-4"></div>

      {/* Workspaces */}
      <div className="flex flex-col gap-3">
        {workspaces.map((workspace) => (
          <button
            key={workspace._id}
            onClick={() => fetchChannels(workspace._id)}
            title={workspace.name}
            className={`w-12 h-12 rounded-xl font-bold transition-all duration-200
              ${
                selectedWorkspace === workspace._id
                  ? "bg-violet-600 scale-105"
                  : "bg-[#1A1030] hover:bg-violet-500"
              }`}
          >
            {workspace.name.charAt(0).toUpperCase()}
          </button>
        ))}
      </div>

        {/* Spacer */}
        <div className="flex-1"></div>

            {/* Add User */}
            <button
                onClick={inviteUser}
                title="Add User to Workspace"
                className="w-12 h-12 rounded-xl bg-[#1A1030] hover:bg-blue-600 transition text-xl mb-3"
            >
                👤
            </button>

            {/* Create Workspace */}
            <button
                onClick={createWorkspace}
                title="Create Workspace"
                className="w-12 h-12 rounded-xl bg-[#1A1030] hover:bg-green-600 transition text-2xl mb-4"
            >
                +
            </button>
        </div>
  );
}