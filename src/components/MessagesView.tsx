import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../store/useStore';

interface Message {
  id: number;
  sender: 'me' | 'client';
  text: string;
  time: string;
  type?: 'text' | 'image' | 'file';
  fileUrl?: string;
}

interface Chat {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

const INITIAL_CHATS: Chat[] = [
  {
    id: 1,
    name: '张总 (TechCorp)',
    avatar: 'https://picsum.photos/seed/user1/40/40',
    lastMessage: '好的，没问题。我今天下午调整一下再发给您确认。',
    time: '10:42 AM',
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: 'client', text: '你好，我已经看了你发来的初稿，整体感觉不错。', time: '10:30 AM' },
      { id: 2, sender: 'client', text: '不过在色彩搭配上，希望能再亮一点。', time: '10:31 AM' },
      { id: 3, sender: 'me', text: '好的，没问题。我今天下午调整一下再发给您确认。', time: '10:42 AM' }
    ]
  },
  {
    id: 2,
    name: '李总 (DesignHub)',
    avatar: 'https://picsum.photos/seed/user2/40/40',
    lastMessage: '尾款已经打过去了，请查收。',
    time: '昨天',
    unread: 2,
    online: false,
    messages: [
      { id: 1, sender: 'me', text: '项目源文件已经打包发送到您的邮箱了。', time: '昨天 15:00' },
      { id: 2, sender: 'client', text: '收到了，非常感谢！合作愉快。', time: '昨天 15:30' },
      { id: 3, sender: 'client', text: '尾款已经打过去了，请查收。', time: '昨天 15:35' }
    ]
  },
  {
    id: 3,
    name: '王经理 (StartupX)',
    avatar: 'https://picsum.photos/seed/user3/40/40',
    lastMessage: '下周一我们开个会过一下需求？',
    time: '星期二',
    unread: 0,
    online: true,
    messages: [
      { id: 1, sender: 'client', text: '下周一我们开个会过一下需求？', time: '星期二 09:00' }
    ]
  },
  {
    id: 4,
    name: '赵总 (E-commerce)',
    avatar: 'https://picsum.photos/seed/user4/40/40',
    lastMessage: '期待您的回复。',
    time: '星期一',
    unread: 0,
    online: false,
    messages: [
      { id: 1, sender: 'client', text: '您好，我们想开发一个类似淘宝的商城，请问大概需要多少预算？', time: '星期一 10:00' },
      { id: 2, sender: 'client', text: '期待您的回复。', time: '星期一 10:05' }
    ]
  }
];

export default function MessagesView() {
  const { user } = useStore();
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState(INITIAL_CHATS[0].id);
  const [inputText, setInputText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [showDetails, setShowDetails] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  const activeChat = chats.find(c => c.id === activeChatId);

  const filteredChats = chats.filter(chat => 
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages]);

  const handleChatSelect = (id: number) => {
    setActiveChatId(id);
    setChats(chats.map(chat => chat.id === id ? { ...chat, unread: 0 } : chat));
    setShowDetails(false); // close details when switching chat
  };

  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim() || !activeChat) return;

    const newMessage: Message = {
      id: Date.now(),
      sender: 'me',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChats(chats.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: inputText,
          time: newMessage.time
        };
      }
      return chat;
    }));

    setInputText('');
    setShowEmojiPicker(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleEmojiClick = (emoji: string) => {
    setInputText(prev => prev + emoji);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'file' | 'image') => {
    const file = e.target.files?.[0];
    if (!file || !activeChat) return;
    
    const newMessage: Message = {
      id: Date.now(),
      sender: 'me',
      text: type === 'image' ? `[图片: ${file.name}]` : `[附件: ${file.name}]`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      type: type,
      fileUrl: URL.createObjectURL(file)
    };

    setChats(chats.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [...chat.messages, newMessage],
          lastMessage: newMessage.text,
          time: newMessage.time
        };
      }
      return chat;
    }));
    
    // Reset input
    e.target.value = '';
  };

  if (!user) return null;

  const emojis = ['😀', '😂', '🥰', '😎', '🥺', '🤔', '👍', '🙏', '🎉', '🔥', '✨', '🚀', '💡', '👀', '💯'];

  return (
    <div className="animate-in fade-in duration-300 h-full flex flex-col">
      <div className="flex-1 bg-white dark:bg-gray-900 rounded-none sm:rounded-2xl border-0 sm:border border-gray-200 dark:border-gray-800 shadow-none sm:shadow-sm overflow-hidden flex transition-colors">
        {/* Left Sidebar - Chat List */}
        <div className="w-80 flex-shrink-0 border-r border-gray-100 dark:border-gray-800 flex flex-col bg-gray-50/50 dark:bg-gray-900/50 transition-colors">
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 transition-colors">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-[18px]">search</span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索联系人或消息..." 
                className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-gray-800 border-transparent rounded-xl text-sm focus:bg-white dark:focus:bg-gray-700 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500" 
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-gray-50 dark:divide-gray-800/50 custom-scrollbar">
            {filteredChats.length > 0 ? filteredChats.map((chat) => (
              <div 
                key={chat.id} 
                onClick={() => handleChatSelect(chat.id)}
                className={`p-4 cursor-pointer transition-all flex gap-3 relative ${
                  activeChatId === chat.id 
                    ? 'bg-primary-10/50 dark:bg-primary-900/20 border-l-4 border-primary' 
                    : 'hover:bg-gray-50 dark:hover:bg-gray-800/50 border-l-4 border-transparent'
                }`}
              >
                <div className="relative flex-shrink-0">
                  <img src={chat.avatar} alt={chat.name} className="w-12 h-12 rounded-full object-cover border border-gray-100 dark:border-gray-700" referrerPolicy="no-referrer" />
                  {chat.online && (
                    <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-gray-900 rounded-full"></span>
                  )}
                </div>
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex justify-between items-baseline mb-1">
                    <div className={`text-sm font-bold truncate ${activeChatId === chat.id ? 'text-primary dark:text-blue-400' : 'text-gray-900 dark:text-gray-100'}`}>
                      {chat.name}
                    </div>
                    <span className="text-[11px] text-gray-400 flex-shrink-0 ml-2">{chat.time}</span>
                  </div>
                  <div className="flex justify-between items-center gap-2">
                    <div className="text-xs text-gray-500 dark:text-gray-400 truncate">{chat.lastMessage}</div>
                    {chat.unread > 0 && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 min-w-[1.25rem] text-center">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )) : (
              <div className="p-8 text-center text-gray-400 text-sm">
                没有找到相关联系人
              </div>
            )}
          </div>
        </div>

        {/* Right Area - Chat Content */}
        {activeChat ? (
          <div className="flex-1 flex flex-col bg-[#F8FAFC] dark:bg-[#0F172A] transition-colors relative">
            {/* Chat Header */}
            <div className="h-16 px-6 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex justify-between items-center shadow-sm z-10 flex-shrink-0 transition-colors">
              <div className="flex items-center gap-3">
                <img src={activeChat.avatar} alt={activeChat.name} className="w-10 h-10 rounded-full object-cover border border-gray-100 dark:border-gray-700" referrerPolicy="no-referrer" />
                <div>
                  <div className="font-bold text-gray-900 dark:text-white text-sm">{activeChat.name}</div>
                  <div className={`text-xs flex items-center gap-1 ${activeChat.online ? 'text-green-500' : 'text-gray-400'}`}>
                    {activeChat.online ? (
                      <><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> 在线</>
                    ) : (
                      <><span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span> 离线</>
                    )}
                  </div>
                </div>
              </div>
              <div className="flex gap-1">
                <button 
                  onClick={() => setShowDetails(!showDetails)}
                  className={`p-2 rounded-full transition-colors ${showDetails ? 'text-primary bg-primary-10 dark:bg-primary-900/30' : 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'}`} 
                  title="更多选项"
                >
                  <span className="material-symbols-outlined text-[20px]">more_vert</span>
                </button>
              </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
              {/* Messages Area */}
              <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-6 custom-scrollbar relative">
                {activeChat.messages.map((msg, index) => {
                  const isMe = msg.sender === 'me';
                  const showAvatar = index === 0 || activeChat.messages[index - 1].sender !== msg.sender;
                  
                  return (
                    <div key={msg.id} className={`flex gap-3 max-w-[80%] ${isMe ? 'self-end flex-row-reverse' : 'self-start'}`}>
                      <div className="w-8 flex-shrink-0 flex flex-col justify-end">
                        {showAvatar && (
                          <img 
                            src={isMe ? user.avatar : activeChat.avatar} 
                            alt="Avatar" 
                            className="w-8 h-8 rounded-full object-cover shadow-sm border border-gray-100 dark:border-gray-700" 
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>
                      <div className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                        <div 
                          className={`px-4 py-3 shadow-sm text-sm leading-relaxed ${
                            isMe 
                              ? 'bg-gradient-to-br from-primary to-blue-600 text-white rounded-2xl rounded-br-sm' 
                              : 'bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 border border-gray-100 dark:border-gray-700 rounded-2xl rounded-bl-sm'
                          }`}
                        >
                          {msg.type === 'image' && msg.fileUrl ? (
                            <div className="flex flex-col gap-2">
                              <img src={msg.fileUrl} alt="uploaded" className="max-w-[200px] rounded-lg border border-white/20" />
                              <span>{msg.text}</span>
                            </div>
                          ) : msg.type === 'file' ? (
                            <div className="flex items-center gap-2 bg-black/10 dark:bg-white/10 p-2 rounded-lg">
                              <span className="material-symbols-outlined text-[20px]">description</span>
                              <span className="underline underline-offset-2">{msg.text}</span>
                            </div>
                          ) : (
                            msg.text
                          )}
                        </div>
                        <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-1.5 px-1">{msg.time}</span>
                      </div>
                    </div>
                  );
                })}
                <div ref={messagesEndRef} />
              </div>

              {/* Details Sidebar (Slide-out) */}
              {showDetails && (
                <div className="w-72 border-l border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 flex flex-col animate-in slide-in-from-right-8 duration-300">
                  <div className="p-6 flex flex-col items-center border-b border-gray-100 dark:border-gray-800">
                    <img src={activeChat.avatar} alt={activeChat.name} className="w-20 h-20 rounded-full object-cover border-4 border-gray-50 dark:border-gray-800 mb-4" referrerPolicy="no-referrer" />
                    <div className="font-bold text-lg text-gray-900 dark:text-white">{activeChat.name}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mb-4">客户 / 合作伙伴</div>
                    <div className="flex gap-2 w-full">
                      <button className="flex-1 py-2 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-[18px]">person</span>
                        主页
                      </button>
                      <button className="flex-1 py-2 bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl text-sm font-medium transition-colors flex items-center justify-center gap-1">
                        <span className="material-symbols-outlined text-[18px]">search</span>
                        搜索
                      </button>
                    </div>
                  </div>
                  <div className="p-4 flex-1 overflow-y-auto">
                    <div className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-3 px-2">共享文件</div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-500 flex items-center justify-center">
                          <span className="material-symbols-outlined">description</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">需求文档_v2.pdf</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">2.4 MB</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer transition-colors">
                        <div className="w-10 h-10 rounded-lg bg-purple-50 dark:bg-purple-900/20 text-purple-500 flex items-center justify-center">
                          <span className="material-symbols-outlined">image</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">设计稿_首页.png</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">5.1 MB</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 flex-shrink-0 transition-colors relative">
              {showEmojiPicker && (
                <div className="absolute bottom-full left-4 mb-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-xl rounded-2xl p-3 grid grid-cols-5 gap-2 animate-in fade-in slide-in-from-bottom-2 z-20">
                  {emojis.map(emoji => (
                    <button 
                      key={emoji} 
                      onClick={() => handleEmojiClick(emoji)}
                      className="w-10 h-10 flex items-center justify-center text-xl hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-all hover:scale-110 active:scale-95"
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              )}
              
              <div className="flex flex-col gap-2 bg-gray-50 dark:bg-gray-800/50 p-2 rounded-2xl border border-gray-200 dark:border-gray-700 focus-within:border-primary/50 dark:focus-within:border-primary/50 focus-within:bg-white dark:focus-within:bg-gray-800 focus-within:shadow-sm transition-all">
                <textarea 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="输入消息... (Enter 发送，Shift+Enter 换行)" 
                  className="w-full bg-transparent border-none outline-none text-sm px-3 py-2 resize-none min-h-[44px] max-h-[120px] text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 custom-scrollbar"
                  rows={1}
                />
                <div className="flex justify-between items-center px-2 pb-1">
                  <div className="flex gap-1">
                    <button 
                      onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                      className={`p-1.5 rounded-lg transition-colors ${showEmojiPicker ? 'text-primary bg-primary-10 dark:bg-primary-900/30' : 'text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700'}`} 
                      title="表情"
                    >
                      <span className="material-symbols-outlined text-[20px]">mood</span>
                    </button>
                    
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      onChange={(e) => handleFileUpload(e, 'file')}
                    />
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors" 
                      title="附件"
                    >
                      <span className="material-symbols-outlined text-[20px]">attach_file</span>
                    </button>

                    <input 
                      type="file" 
                      accept="image/*"
                      ref={imageInputRef} 
                      className="hidden" 
                      onChange={(e) => handleFileUpload(e, 'image')}
                    />
                    <button 
                      onClick={() => imageInputRef.current?.click()}
                      className="p-1.5 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors" 
                      title="图片"
                    >
                      <span className="material-symbols-outlined text-[20px]">image</span>
                    </button>
                  </div>
                  <button 
                    onClick={handleSendMessage}
                    disabled={!inputText.trim()}
                    className="px-5 py-2 bg-primary text-white rounded-xl hover:bg-blue-700 transition-all shadow-sm flex items-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-bold active:scale-95"
                  >
                    发送
                    <span className="material-symbols-outlined text-[16px]">send</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center bg-[#F8FAFC] dark:bg-[#0F172A] text-gray-400 dark:text-gray-600 transition-colors">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-4xl opacity-50">chat_bubble</span>
            </div>
            <div className="font-medium">选择一个联系人开始聊天</div>
          </div>
        )}
      </div>
    </div>
  );
}
