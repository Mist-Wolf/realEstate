import { Head, router, useForm } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, ArrowLeft, Home, User, MoreVertical, AlertCircle } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
    id: number;
    content: string;
    sender_id: number;
    created_at: string;
    is_read: boolean;
}

interface Conversation {
    id: number;
    boarding_house: {
        id: number;
        name: string;
        address: string;
    };
    other_user: {
        id: number;
        name: string;
        email: string;
    };
    status: 'active' | 'archived' | 'blocked';
}

interface Props {
    auth: {
        user: any;
    };
    conversation: Conversation;
    messages: Message[];
}

export default function ConversationDetail({ auth, conversation, messages }: Props) {
    const [showOptions, setShowOptions] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const { data, setData, post, processing, reset } = useForm({
        message: '',
    });

    // Auto-scroll to bottom on new messages
    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
        }
    }, [data.message]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (data.message.trim() && !processing) {
            post(`/conversations/${conversation.id}/messages`, {
                preserveScroll: true,
                onSuccess: () => {
                    reset('message');
                    if (textareaRef.current) {
                        textareaRef.current.style.height = 'auto';
                    }
                },
            });
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    const formatMessageTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

        if (diffInHours < 24) {
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } else if (diffInHours < 168) {
            return date.toLocaleDateString('en-US', { weekday: 'short', hour: '2-digit', minute: '2-digit' });
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
        }
    };

    const groupMessagesByDate = (messages: Message[]) => {
        const groups: { [key: string]: Message[] } = {};
        
        messages.forEach(message => {
            const date = new Date(message.created_at);
            const dateKey = date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
            
            if (!groups[dateKey]) {
                groups[dateKey] = [];
            }
            groups[dateKey].push(message);
        });

        return groups;
    };

    const messageGroups = groupMessagesByDate(messages);

    const archiveConversation = () => {
        if (confirm('Archive this conversation?')) {
            router.post(`/conversations/${conversation.id}/archive`);
        }
    };

    const blockUser = () => {
        if (confirm('Block this user? You will no longer receive messages from them.')) {
            router.post(`/conversations/${conversation.id}/block`);
        }
    };

    return (
        <Layout user={auth.user}>
            <Head title={`Chat with ${conversation.other_user.name}`} />

            <div className="h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col">
                {/* Header */}
                <div className="bg-white shadow-lg border-b border-gray-200">
                    <div className="max-w-5xl mx-auto px-4 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() => router.visit('/conversations')}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                                >
                                    <ArrowLeft className="text-gray-600" />
                                </button>

                                <div className="w-12 h-12 bg-gradient-to-br from-[#ef0d50] to-[#d00b45] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                    {conversation.other_user.name.charAt(0).toUpperCase()}
                                </div>

                                <div>
                                    <h1 className="font-bold text-gray-800 text-lg">
                                        {conversation.other_user.name}
                                    </h1>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Home size={14} />
                                        <button
                                            onClick={() => router.visit(`/boarding-houses/${conversation.boarding_house.id}`)}
                                            className="hover:text-[#ef0d50] transition"
                                        >
                                            {conversation.boarding_house.name}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="relative">
                                <button
                                    onClick={() => setShowOptions(!showOptions)}
                                    className="p-2 hover:bg-gray-100 rounded-lg transition"
                                >
                                    <MoreVertical className="text-gray-600" />
                                </button>

                                <AnimatePresence>
                                    {showOptions && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50"
                                        >
                                            <button
                                                onClick={archiveConversation}
                                                className="w-full px-4 py-2 text-left hover:bg-gray-50 transition text-gray-700"
                                            >
                                                Archive Conversation
                                            </button>
                                            <button
                                                onClick={blockUser}
                                                className="w-full px-4 py-2 text-left hover:bg-red-50 transition text-red-600"
                                            >
                                                Block User
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto">
                    <div className="max-w-5xl mx-auto px-4 py-6">
                        {conversation.status === 'blocked' && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-center gap-3"
                            >
                                <AlertCircle className="text-red-600" />
                                <p className="text-red-800">
                                    This conversation has been blocked. You cannot send or receive messages.
                                </p>
                            </motion.div>
                        )}

                        {Object.entries(messageGroups).length === 0 ? (
                            <div className="text-center py-12">
                                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Send size={32} className="text-gray-400" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">No messages yet</h3>
                                <p className="text-gray-600">Send your first message to start the conversation!</p>
                            </div>
                        ) : (
                            Object.entries(messageGroups).map(([date, groupMessages]) => (
                                <div key={date} className="mb-8">
                                    {/* Date Separator */}
                                    <div className="flex items-center justify-center mb-6">
                                        <div className="bg-gray-200 text-gray-600 text-xs px-4 py-1 rounded-full font-medium">
                                            {date}
                                        </div>
                                    </div>

                                    {/* Messages */}
                                    <div className="space-y-4">
                                        {groupMessages.map((message, index) => {
                                            const isOwnMessage = message.sender_id === auth.user.id;
                                            return (
                                                <motion.div
                                                    key={message.id}
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: index * 0.02 }}
                                                    className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                                                >
                                                    <div className={`max-w-[70%] ${isOwnMessage ? 'order-2' : 'order-1'}`}>
                                                        <div
                                                            className={`rounded-2xl px-4 py-3 shadow-md ${
                                                                isOwnMessage
                                                                    ? 'bg-gradient-to-br from-[#ef0d50] to-[#d00b45] text-white'
                                                                    : 'bg-white text-gray-800'
                                                            }`}
                                                        >
                                                            <p className="whitespace-pre-wrap break-words">{message.content}</p>
                                                        </div>
                                                        <div className={`mt-1 text-xs text-gray-500 ${isOwnMessage ? 'text-right' : 'text-left'}`}>
                                                            {formatMessageTime(message.created_at)}
                                                            {isOwnMessage && (
                                                                <span className="ml-2">
                                                                    {message.is_read ? '✓✓' : '✓'}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Message Input */}
                {conversation.status !== 'blocked' && (
                    <div className="bg-white border-t border-gray-200 shadow-lg">
                        <div className="max-w-5xl mx-auto px-4 py-4">
                            <form onSubmit={handleSubmit} className="flex items-end gap-3">
                                <div className="flex-1">
                                    <textarea
                                        ref={textareaRef}
                                        value={data.message}
                                        onChange={e => setData('message', e.target.value)}
                                        onKeyDown={handleKeyDown}
                                        placeholder="Type a message... (Enter to send, Shift+Enter for new line)"
                                        rows={1}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-[#ef0d50] resize-none max-h-32"
                                        disabled={processing}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={!data.message.trim() || processing}
                                    className="px-6 py-3 bg-[#ef0d50] text-white rounded-xl hover:bg-[#d00b45] transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-semibold shadow-lg"
                                >
                                    <Send size={20} />
                                    Send
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </Layout>
    );
}
