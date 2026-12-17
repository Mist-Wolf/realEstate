import { Head, router, useForm } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ArrowLeft, Home, MoreVertical, Send } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Layout from '../../layouts/Layout';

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

export default function ConversationDetail({
    auth,
    conversation,
    messages,
}: Props) {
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
            textareaRef.current.style.height =
                textareaRef.current.scrollHeight + 'px';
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
            return date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
            });
        } else if (diffInHours < 168) {
            return date.toLocaleDateString('en-US', {
                weekday: 'short',
                hour: '2-digit',
                minute: '2-digit',
            });
        } else {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        }
    };

    const groupMessagesByDate = (messages: Message[]) => {
        const groups: { [key: string]: Message[] } = {};

        messages.forEach((message) => {
            const date = new Date(message.created_at);
            const dateKey = date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
            });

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
        if (
            confirm(
                'Block this user? You will no longer receive messages from them.',
            )
        ) {
            router.post(`/conversations/${conversation.id}/block`);
        }
    };

    return (
        <Layout user={auth.user}>
            <Head title={`Chat with ${conversation.other_user.name}`} />

            <div className="flex h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-purple-50">
                {/* Header */}
                <div className="border-b border-gray-200 bg-white shadow-lg">
                    <div className="mx-auto max-w-5xl px-4 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <button
                                    onClick={() =>
                                        router.visit('/conversations')
                                    }
                                    className="rounded-lg p-2 transition hover:bg-gray-100"
                                >
                                    <ArrowLeft className="text-gray-600" />
                                </button>

                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ef0d50] to-[#d00b45] text-lg font-bold text-white shadow-lg">
                                    {conversation.other_user.name
                                        .charAt(0)
                                        .toUpperCase()}
                                </div>

                                <div>
                                    <h1 className="text-lg font-bold text-gray-800">
                                        {conversation.other_user.name}
                                    </h1>
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Home size={14} />
                                        <button
                                            onClick={() =>
                                                router.visit(
                                                    `/boarding-houses/${conversation.boarding_house.id}`,
                                                )
                                            }
                                            className="transition hover:text-[#ef0d50]"
                                        >
                                            {conversation.boarding_house.name}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div className="relative">
                                <button
                                    onClick={() => setShowOptions(!showOptions)}
                                    className="rounded-lg p-2 transition hover:bg-gray-100"
                                >
                                    <MoreVertical className="text-gray-600" />
                                </button>

                                <AnimatePresence>
                                    {showOptions && (
                                        <motion.div
                                            initial={{ opacity: 0, y: -10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -10 }}
                                            className="absolute top-full right-0 z-50 mt-2 w-48 rounded-lg border border-gray-200 bg-white py-2 shadow-xl"
                                        >
                                            <button
                                                onClick={archiveConversation}
                                                className="w-full px-4 py-2 text-left text-gray-700 transition hover:bg-gray-50"
                                            >
                                                Archive Conversation
                                            </button>
                                            <button
                                                onClick={blockUser}
                                                className="w-full px-4 py-2 text-left text-red-600 transition hover:bg-red-50"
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
                    <div className="mx-auto max-w-5xl px-4 py-6">
                        {conversation.status === 'blocked' && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mb-6 flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4"
                            >
                                <AlertCircle className="text-red-600" />
                                <p className="text-red-800">
                                    This conversation has been blocked. You
                                    cannot send or receive messages.
                                </p>
                            </motion.div>
                        )}

                        {Object.entries(messageGroups).length === 0 ? (
                            <div className="py-12 text-center">
                                <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
                                    <Send size={32} className="text-gray-400" />
                                </div>
                                <h3 className="mb-2 text-xl font-bold text-gray-800">
                                    No messages yet
                                </h3>
                                <p className="text-gray-600">
                                    Send your first message to start the
                                    conversation!
                                </p>
                            </div>
                        ) : (
                            Object.entries(messageGroups).map(
                                ([date, groupMessages]) => (
                                    <div key={date} className="mb-8">
                                        {/* Date Separator */}
                                        <div className="mb-6 flex items-center justify-center">
                                            <div className="rounded-full bg-gray-200 px-4 py-1 text-xs font-medium text-gray-600">
                                                {date}
                                            </div>
                                        </div>

                                        {/* Messages */}
                                        <div className="space-y-4">
                                            {groupMessages.map(
                                                (message, index) => {
                                                    const isOwnMessage =
                                                        message.sender_id ===
                                                        auth.user.id;
                                                    return (
                                                        <motion.div
                                                            key={message.id}
                                                            initial={{
                                                                opacity: 0,
                                                                y: 20,
                                                            }}
                                                            animate={{
                                                                opacity: 1,
                                                                y: 0,
                                                            }}
                                                            transition={{
                                                                delay:
                                                                    index *
                                                                    0.02,
                                                            }}
                                                            className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                                                        >
                                                            <div
                                                                className={`max-w-[70%] ${isOwnMessage ? 'order-2' : 'order-1'}`}
                                                            >
                                                                <div
                                                                    className={`rounded-2xl px-4 py-3 shadow-md ${
                                                                        isOwnMessage
                                                                            ? 'bg-gradient-to-br from-[#ef0d50] to-[#d00b45] text-white'
                                                                            : 'bg-white text-gray-800'
                                                                    }`}
                                                                >
                                                                    <p className="break-words whitespace-pre-wrap">
                                                                        {
                                                                            message.content
                                                                        }
                                                                    </p>
                                                                </div>
                                                                <div
                                                                    className={`mt-1 text-xs text-gray-500 ${isOwnMessage ? 'text-right' : 'text-left'}`}
                                                                >
                                                                    {formatMessageTime(
                                                                        message.created_at,
                                                                    )}
                                                                    {isOwnMessage && (
                                                                        <span className="ml-2">
                                                                            {message.is_read
                                                                                ? '✓✓'
                                                                                : '✓'}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </motion.div>
                                                    );
                                                },
                                            )}
                                        </div>
                                    </div>
                                ),
                            )
                        )}
                        <div ref={messagesEndRef} />
                    </div>
                </div>

                {/* Message Input */}
                {conversation.status !== 'blocked' && (
                    <div className="border-t border-gray-200 bg-white shadow-lg">
                        <div className="mx-auto max-w-5xl px-4 py-4">
                            <form
                                onSubmit={handleSubmit}
                                className="flex items-end gap-3"
                            >
                                <div className="flex-1">
                                    <textarea
                                        ref={textareaRef}
                                        value={data.message}
                                        onChange={(e) =>
                                            setData('message', e.target.value)
                                        }
                                        onKeyDown={handleKeyDown}
                                        placeholder="Type a message... (Enter to send, Shift+Enter for new line)"
                                        rows={1}
                                        className="max-h-32 w-full resize-none rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                        disabled={processing}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    disabled={
                                        !data.message.trim() || processing
                                    }
                                    className="flex items-center gap-2 rounded-xl bg-[#ef0d50] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-[#d00b45] disabled:cursor-not-allowed disabled:opacity-50"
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
