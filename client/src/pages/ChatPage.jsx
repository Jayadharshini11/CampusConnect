import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, Wifi, WifiOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { userApi, messageApi } from '../api/services';
import { getErrorMessage } from '../api/axios';
import { Alert, Avatar, Spinner } from '../components/UI';

export const ChatPage = () => {
  const { user } = useAuth();
  const { socket, connected } = useSocket();
  const [searchParams] = useSearchParams();
  const initialUserId = searchParams.get('userId') || '';

  const [contacts, setContacts] = useState([]);
  const [activeUserId, setActiveUserId] = useState(initialUserId);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const bottomRef = useRef(null);

  useEffect(() => {
    const loadContacts = async () => {
      setLoading(true);
      try {
        const res = await userApi.list({ limit: 50 });
        const others = (res.data.data.items || []).filter((u) => u._id !== user?._id);
        setContacts(others);
        if (!activeUserId && others.length > 0) {
          setActiveUserId(others[0]._id);
        }
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load contacts'));
      } finally {
        setLoading(false);
      }
    };
    loadContacts();
  }, [user?._id]);

  useEffect(() => {
    if (!activeUserId) return;
    const loadConversation = async () => {
      try {
        const res = await messageApi.getConversation(activeUserId, { limit: 50 });
        const items = [...(res.data.data.items || [])].reverse();
        setMessages(items);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to load messages'));
      }
    };
    loadConversation();
  }, [activeUserId]);

  useEffect(() => {
    if (!socket) return;
    const handleIncoming = ({ message }) => {
      const involvesActive =
        (message.senderId === activeUserId && message.recipientId === user?._id) ||
        (message.senderId === user?._id && message.recipientId === activeUserId);

      if (involvesActive) {
        setMessages((prev) =>
          prev.some((m) => m._id === message._id) ? prev : [...prev, message]
        );
      }
    };
    socket.on('chat:message', handleIncoming);
    return () => {
      socket.off('chat:message', handleIncoming);
    };
  }, [socket, activeUserId, user?._id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e) => {
    e.preventDefault();
    const content = text.trim();
    if (!content || !activeUserId) return;
    setError('');
    setText('');

    if (socket && connected) {
      socket.emit('chat:send', { recipientId: activeUserId, content }, (ack) => {
        if (!ack?.success) {
          setError(ack?.message || 'Failed to send message');
        }
      });
    } else {
      try {
        const res = await messageApi.send({ recipientId: activeUserId, content });
        setMessages((prev) => [...prev, res.data.data.message]);
      } catch (err) {
        setError(getErrorMessage(err, 'Failed to send message'));
      }
    }
  };

  const activeContact = contacts.find((c) => c._id === activeUserId);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-[#E2E8ED]">Messages</h1>
        <span
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
            connected ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
          }`}
        >
          {connected ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
          {connected ? 'Live' : 'Reconnecting...'}
        </span>
      </div>

      <Alert type="error" message={error} onClose={() => setError('')} />

      {loading ? (
        <div className="flex justify-center py-10">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="bg-[#253545] border border-[#34404D] rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 h-[540px]">
          {/* Contacts */}
          <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#34404D] overflow-y-auto">
            {contacts.length === 0 ? (
              <p className="p-4 text-xs text-[#AAB7C4]">No students available to chat.</p>
            ) : (
              contacts.map((c) => (
                <button
                  key={c._id}
                  type="button"
                  onClick={() => setActiveUserId(c._id)}
                  className={`w-full flex items-center gap-2.5 p-3 text-left border-b border-[#34404D] transition-colors ${
                    activeUserId === c._id ? 'bg-[#702D38]/30' : 'hover:bg-[#1D2A38]'
                  }`}
                >
                  <Avatar name={c.name} src={c.avatarUrl} size="sm" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#E2E8ED] truncate">{c.name}</p>
                    <p className="text-[11px] text-[#AAB7C4] truncate">
                      {c.department || 'Student'}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>

          {/* Conversation */}
          <div className="md:col-span-8 flex flex-col h-full">
            {activeContact ? (
              <>
                <div className="px-4 py-3 border-b border-[#34404D] flex items-center gap-2.5 bg-[#1D2A38]">
                  <Avatar name={activeContact.name} src={activeContact.avatarUrl} size="sm" />
                  <div>
                    <p className="text-sm font-semibold text-[#E2E8ED]">{activeContact.name}</p>
                    <p className="text-[11px] text-[#AAB7C4]">{activeContact.department}</p>
                  </div>
                </div>

                <div className="flex-1 p-4 overflow-y-auto space-y-2.5">
                  {messages.map((m) => {
                    const isMine = m.senderId === user?._id;
                    return (
                      <div
                        key={m._id}
                        className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[75%] px-3.5 py-2 rounded-xl text-xs ${
                            isMine
                              ? 'bg-[#702D38] text-white'
                              : 'bg-[#F1F5F9] text-[#E2E8ED]'
                          }`}
                        >
                          <p>{m.content}</p>
                          <p
                            className={`text-[10px] mt-1 ${
                              isMine ? 'text-blue-100' : 'text-[#AAB7C4]'
                            }`}
                          >
                            {new Date(m.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={bottomRef} />
                </div>

                <form
                  onSubmit={handleSend}
                  className="p-3 border-t border-[#34404D] flex items-center gap-2"
                >
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 px-3.5 py-2 text-xs bg-[#1D2A38] border border-[#34404D] rounded-lg focus:outline-none focus:border-[#8299AC]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-[#702D38] text-white text-xs font-semibold hover:bg-[#863845] flex items-center gap-1"
                  >
                    <Send className="w-3.5 h-3.5" /> Send
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-xs text-[#AAB7C4]">
                Select a student to start chatting.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
