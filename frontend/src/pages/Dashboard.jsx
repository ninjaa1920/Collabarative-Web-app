import {useEffect, useRef} from "react";
import { useNavigate } from "react-router-dom";
import socket from "../socket";
import { useState } from "react";
import axios from "axios";
import WorkspaceSidebar from "../components/WorkspaceSidebar";
import ChannelSidebar from "../components/ChannelSidebar";
import ChatHeader from "../components/ChatHeader";
import MessageCard from "../components/MessageCard";
import MessageList from "../components/MessageList";
import MessageInput from "../components/MessageInput";
import Home from "./Home";



function Dashboard(){
    const [messages,setMessages]=useState([]);
    const [input,setInput]=useState("");
    const [workspaces,setWorkspaces]=useState([]);
    const [channels,setChannels]=useState([]);
    const [selectedWorkspace,setSelectedWorkspace]=useState(null);
    const [selectedChannel,setSelectedChannel]=useState(null);
    const [channelMembers,setChannelMembers]=useState([]);
    const [channelCreator,setChannelCreator]=useState(null);
    const [showMembers,setShowMembers]=useState(false);
    const [showInviteModel,setShowInviteModel]=useState(false);
    const fileInputRef=useRef(null);
    const [aiSummary,setAiSummary]=useState("");
    const [showSummary,setShowSummary]=useState(false);
    const [pdfSummary,setPdfSummary]=useState("");
    const [showPdfSummary,setShowPdfSummary]=useState(false);
    const [loadingPdfSummary, setLoadingPdfSummary] = useState(false);
    const [showPdfChat,setShowPdfChat]=useState(false);
    const [pdfQuestion,setPdfQuestion]=useState("");
    const [pdfAnswer,setPdfAnswer]=useState("");
    const [selectedPdfId,setSelectedPdfId]=useState(null);
    
    const navigate=useNavigate();

    useEffect(()=>{
        const token=localStorage.getItem("token");
        if(!token){
            navigate("/login");
        }
    },[navigate]);
    useEffect(()=>{
        fetchMembers();
    },[selectedChannel]);
    const fetchMembers=async()=>{
        if(!selectedChannel)return;
        try{
            const token=localStorage.getItem("token");
            const response=await axios.get(
                `http://localhost:5000/channel/${selectedChannel._id}/members`,
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                }
            );
            setChannelCreator(response.data.creator);
            setChannelMembers(response.data.members);
        }catch(error){
            console.log(error);
        }
    };
    useEffect(()=>{
        socket.on("newMessage",(message)=>{
            console.log("Recieved",message);  //useeffect means when a component changes then the fucntion which is to perofrmed,like as here [] means at first when the component will render then this will be used //
            setMessages((prev)=>[...prev,message]);
        });
        return ()=>{
            socket.off("newMessage");
        }
    },[]);
    useEffect(()=>{
        const fetchWorkspaces=async()=>{
            try{
                const token=localStorage.getItem("token");
                const response=await axios.get(
                    "http://localhost:5000/workspace/all",
                    {
                        headers:{
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );
                setWorkspaces(response.data.workspaces);
            }catch(error){
                console.log(error);
            }
        };
        fetchWorkspaces();

    },[]);
    useEffect(()=>{
        if(!selectedChannel)return ;
        const fetchMessages=async()=>{
            try{
                const token=localStorage.getItem("token");
                const response=await axios.get(
                    `http://localhost:5000/message/${selectedChannel._id}`,
                    {
                        headers:{
                            Authorization:`Bearer ${token}`,
                        },
                    }
                );
                setMessages(response.data.messages);   //Here as inside [selectedChannel] means whenever there will be a change in this selectedChannel all that time the code inside the useeffect will run//
            }catch(error){
                console.log(error);
                setMessages([]);
                setSelectedChannel(null);
            }
        };
        fetchMessages();
    },[selectedChannel]);
    useEffect(()=>{
        socket.on("accessDenied",(data)=>{
            alert(data.message);
        });
        return ()=>{
            socket.off("accessDenied");
        };
    },[]);
    const askPdf=async()=>{
        try{
            const token=localStorage.getItem("token");
            const response=await axios.post(
                "http://localhost:5000/ai/chat-pdf",
                {
                    messageId:selectedPdfId,
                    question:pdfQuestion,
                },
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                },
            );
            setPdfAnswer(response.data.answer);
        }catch(error){
            alert("ERROR");
        }
    }
    const summarizePdf=async(messageId)=>{
        try{
            setLoadingPdfSummary(true);
            const token=localStorage.getItem("token");
            const response=await axios.post(
                "http://localhost:5000/ai/summarize-pdf",
                {
                    messageId,
                },
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                },
            );
            setPdfSummary(response.data.summary);
            setShowPdfSummary(true);
        }catch(error){
            console.log(error);
            alert("failed to summarize");
        }finally{
            setLoadingPdfSummary(false);
        }
    }
    const summarizeChannel=async()=>{
        try{
            if(!selectedChannel){
                alert("Select a channel first");
                return ;
            }
            const token=localStorage.getItem("token");
            const response=await axios.post(
                "http://localhost:5000/ai/summarize",
                {
                    channelId:selectedChannel._id,
                },
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                },
            );
            setAiSummary(response.data.summary);
            setShowSummary(true);
        }catch(error){
            console.log(error);
            alert("Some bugs");
        }
    };
    const handleLogout=()=>{
        socket.disconnect();
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        localStorage.removeItem("userName");
        navigate("/");
    };
    const fetchChannels=async(workspaceId)=>{
        try{
            const token=localStorage.getItem("token");
            const response=await axios.get(
                `http://localhost:5000/channel/${workspaceId}`,
                {
                    headers:{
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            setChannels(response.data.channels);
            setSelectedWorkspace(workspaceId);
        }catch(error){
            console.log(error);
        }
    };
    const sendTestMessage=()=>{
        if(!input.trim()||!selectedChannel)return;
        socket.emit("sendMessage",{
            content:input,           //here we are telling whenever we click that button then it will send content and channelid as this as named as sendMessage,so whenerer in backend we do socket.on("sendMessage) this means whwnever there is a sendMessage the inside data will be sent to backend"//
            channelId:selectedChannel._id,
        });
        setInput("");
    };
    const createWorkspace=async()=>{
        try{
            const name=prompt("Enter the name");
            if(!name)return ;
            const token=localStorage.getItem("token");
            await axios.post(
                "http://localhost:5000/workspace/create",
                {
                    name,
                    description:"",
                },
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                }
            );
            window.location.reload();
        }catch(error){
            console.log(error);
        }
    };
    const createChannel=async()=>{
        try{
            if(!selectedWorkspace){
                alert("Please select a workspace first");
                return;
            }
            const name=prompt("Enter the name of the channel ");
            if(!name)return;
            const isPrivate=window.confirm("Do you want to make this channel private");
            const token=localStorage.getItem("token");
            await axios.post(
                "http://localhost:5000/channel/create",
                {
                    name,
                    workspaceId:selectedWorkspace,
                    isPrivate
                },
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                }
            );
            fetchChannels(selectedWorkspace);
        }catch(error){
            console.log(error);
        }
    };
    const inviteUser=async()=>{
        try{
            if(!selectedWorkspace){
                alert("Select a workspace first");
                return ;
            }
            const email=prompt("Enter user's email");
            if(!email)return ;
            const token=localStorage.getItem("token");
            const response=await axios.post(
                "http://localhost:5000/workspace/invite",
                {
                    workspaceId:selectedWorkspace,
                    email,
                },
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                }
            );
            alert(response.data.message);
        }catch(error){
            alert(error.response?.data?.message || "Something went wrong");
        }
    };
    const inviteToChannel=async()=>{
        try{
            if(!selectedChannel){
                alert("Select a channel first");
                return ;
            }
            if(!selectedChannel.isPrivate){
                alert("Only private channel supports member invites");
                return ;
            }
            const email=prompt("Enter the user email");
            if(!email)return;
            const token=localStorage.getItem("token");
            const response=await axios.post(
                "http://localhost:5000/channel/invite",
                {
                    channelId:selectedChannel._id,
                    email,
                },
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                },
            );
            alert(response.data.message);
            await fetchMembers();
        }catch(error){
            alert(error.response?.data?.message ||"Something went wrong");
        }
    };
    const removeMember=async(memberId)=>{
        try{
            const token=localStorage.getItem("token");
            await axios.post(
                "http://localhost:5000/channel/remove-member",
                {
                    channelId:selectedChannel._id,
                    memberId,
                },
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                }
            );
            setChannelMembers((prev)=>prev.filter((member)=>member._id!==memberId));

        }catch(error){
            console.log(error);
        }
    };
    const handleFileUpload=async(event)=>{
        try{
            const file=event.target.files[0];
            if(!file)return ;
            const formData=new FormData(); //as files cannot we send as json so we create a formData to store the file//
            formData.append("file",file); //here we put the file as "file" in the formData//
            formData.append("channelId",selectedChannel._id);//we also add the channel in which this work is taking place//
            const token=localStorage.getItem("token");
            const response=await axios.post(
                "http://localhost:5000/message/upload",
                formData,//then we are storing the file from the data which is coming from the backend//
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                },
            );
            console.log(response.data);
            setMessages((prev) => [...prev, response.data.data]);
        }catch(error){
            console.log(error);
        }
    }
    const deleteMessage=async(messageId)=>{
        try{
            const token=localStorage.getItem("token");
            await axios.post(
                "http://localhost:5000/message/delete",
                {messageId},
                {
                    headers:{
                        Authorization:`Bearer ${token}`,
                    },
                },
            );
            setMessages((prev)=>
                prev.map((msg)=>
                    msg._id===messageId?{ ...msg, isDeleted: true, content: "" }:msg
                )
            );
        }catch(error){
            alert("Failed to delete message");
        }
    }
    return (
    <div className="h-screen flex bg-gray-100">
        <WorkspaceSidebar
            workspaces={workspaces}
            selectedWorkspace={selectedWorkspace}
            fetchChannels={fetchChannels}
            createWorkspace={createWorkspace}
            inviteUser={inviteUser}
        />

        <ChannelSidebar
            channels={channels}
            selectedChannel={selectedChannel}
            setSelectedChannel={setSelectedChannel}
            createChannel={createChannel}
            socket={socket}
        />

        
        <div className="flex-1 flex flex-col">

        {/* Header */}
        <ChatHeader
            selectedChannel={selectedChannel}
            summarizeChannel={summarizeChannel}
            showMembers={showMembers}
            setShowMembers={setShowMembers}
            handleLogout={handleLogout}
        />
{showMembers && (
  <div className="fixed inset-0 bg-black/40 z-50 flex justify-end">
    <div className="w-[380px] h-full bg-[#140A28] border-l border-[#2D1B4E] shadow-2xl flex flex-col">

      {/* Header */}
      <div className="flex items-center justify-between p-5 border-b border-[#2D1B4E]">
        <h2 className="text-xl font-semibold text-white">
          👥 Members
        </h2>

        <button
          onClick={() => setShowMembers(false)}
          className="text-gray-400 hover:text-white text-xl"
        >
          ✕
        </button>
      </div>

      {/* Member List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {channelMembers.map((member) => (
          <div
            key={member._id}
            className="flex items-center justify-between bg-[#24123D] rounded-xl p-3"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-violet-600 flex items-center justify-center font-bold text-white">
                {member.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="text-white font-medium">
                  {member.name}
                </p>
                <p className="text-xs text-gray-400">
                  {member.email}
                </p>
              </div>
            </div>

        {channelCreator?._id === localStorage.getItem("userId") &&
            member._id !== channelCreator?._id && (
                <button
                    onClick={() => removeMember(member._id)}
                    className="text-red-400 hover:text-red-300"
                >
                    Remove
                </button>
            )}
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-[#2D1B4E]">
        <button
          onClick={inviteToChannel}
          className="w-full bg-violet-600 hover:bg-violet-500 text-white py-3 rounded-xl"
        >
          + Invite Member
        </button>
      </div>

    </div>
  </div>
)}
        <MessageList
            messages={messages}
            summarizePdf={summarizePdf}
            setSelectedPdfId={setSelectedPdfId}
            setPdfQuestion={setPdfQuestion}
            setPdfAnswer={setPdfAnswer}
            setShowPdfChat={setShowPdfChat}
            deleteMessage={deleteMessage}
        />
        <MessageInput
            input={input}
            setInput={setInput}
            sendTestMessage={sendTestMessage}
            fileInputRef={fileInputRef}
            handleFileUpload={handleFileUpload}
        />
        {showSummary && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
                <div className="w-[800px] max-w-[95vw] bg-[#140A28] border border-[#2D1B4E] rounded-2xl shadow-2xl overflow-hidden">

                    <div className="flex items-center justify-between px-6 py-4 border-b border-[#2D1B4E]">
                        <div>
                            <h2 className="text-2xl font-bold text-white">
                                🧠 AI Channel Summary
                            </h2>
                            <p className="text-sm text-gray-400 mt-1">
                                Generated from the current channel conversation
                            </p>
                        </div>

                        <button
                            onClick={() => setShowSummary(false)}
                            className="text-gray-400 hover:text-white text-2xl"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="p-6 max-h-[60vh] overflow-y-auto text-gray-200 whitespace-pre-wrap leading-8">
                        {aiSummary}
                    </div>

                <div className="flex justify-end gap-3 p-5 border-t border-[#2D1B4E]">
                    <button
                        onClick={() => navigator.clipboard.writeText(aiSummary)}
                        className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white"
                    >
                        📋 Copy
                    </button>

                    <button
                        onClick={() => setShowSummary(false)}
                        className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white"
                    >
                        Close
                    </button>
                </div>

            </div>
        </div>
        )}
        {showPdfChat && (
            <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

                <div className="w-[850px] max-w-[95vw] h-[80vh] bg-[#140A28] border border-[#2D1B4E] rounded-2xl overflow-hidden flex flex-col">

                    <div className="px-6 py-4 border-b border-[#2D1B4E]">

                        <h2 className="text-2xl font-bold text-white">
                            🤖 Chat with PDF
                        </h2>

                        <p className="text-gray-400 text-sm mt-1">
                            Ask anything about the uploaded document.
                        </p>

                    </div>

                    <div className="flex-1 overflow-y-auto p-6">

                        <textarea
                            value={pdfQuestion}
                            onChange={(e) => setPdfQuestion(e.target.value)}
                            placeholder="Example: Summarize section 2 or list the key recommendations..."
                            className="w-full h-32 bg-[#24123D] text-white rounded-xl p-4 outline-none"
                        />

                        <button
                            onClick={askPdf}
                            className="mt-4 bg-violet-600 hover:bg-violet-500 text-white px-6 py-2 rounded-xl"
                        >
                            Ask AI
                        </button>

                    {pdfAnswer && (
                        <div className="mt-6 bg-[#24123D] rounded-xl p-5 max-h-80 overflow-y-auto text-gray-200 whitespace-pre-wrap leading-8">
                            {pdfAnswer}
                        </div>
                    )}

                    </div>

                        <div className="flex justify-end p-5 border-t border-[#2D1B4E]">

                            <button
                                onClick={() => setShowPdfChat(false)}
                                className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
                            >
                                Close
                            </button>

                        </div>

                    </div>

                </div>
        )}
{showPdfSummary && (
  <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

    <div className="w-[800px] max-w-[95vw] bg-[#140A28] border border-[#2D1B4E] rounded-2xl overflow-hidden">

      <div className="flex items-center justify-between px-6 py-4 border-b border-[#2D1B4E]">

        <div>
          <h2 className="text-2xl font-bold text-white">
            📄 AI PDF Summary
          </h2>

          <p className="text-sm text-gray-400">
            Generated using AI
          </p>
        </div>

        <button
          onClick={() => setShowPdfSummary(false)}
          className="text-gray-400 hover:text-white text-2xl"
        >
          ✕
        </button>

      </div>

      <div className="p-6 max-h-[60vh] overflow-y-auto whitespace-pre-wrap text-gray-200 leading-8">

        {loadingPdfSummary
          ? "Generating summary..."
          : pdfSummary}

      </div>

      <div className="flex justify-end gap-3 p-5 border-t border-[#2D1B4E]">

        <button
          onClick={() => navigator.clipboard.writeText(pdfSummary)}
          className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white"
        >
          📋 Copy
        </button>

        <button
          onClick={() => setShowPdfSummary(false)}
          className="px-4 py-2 rounded-xl bg-red-500 hover:bg-red-600 text-white"
        >
          Close
        </button>

      </div>

    </div>

  </div>
)}
    </div>
  </div>
);
}
export default Dashboard;