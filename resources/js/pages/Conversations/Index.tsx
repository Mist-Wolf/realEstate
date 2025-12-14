import { Head, router } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion } from 'framer-motion';
import { MessageCircle, User, Home, Clock, Search } from 'lucide-react';
import { useState } from 'react';

interface Message {
    id: number;
    content: string;
    created_at: string;
}

interface Conversation {
    id: number;
    boarding_house: {
        id: number;
        name: string;
    };
    other_user: {
        id: number;
        name: string;
        email: string;
    };
    latest_message: Message | null;
    unread_count: number;
    status: 'active' | 'archived' | 'blocked';
    updated_at: string;
}

interface Props {
    auth: {
        user: any;
    };
    conversations: Conversation[];
}

export default function ConversationsIndex({ auth, conversations }: Props) {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredConversations = conversations.filter(conv =>
        conv.boarding_house.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        conv.other_user.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const openConversation = (id: number) => {
        router.visit(`/conversations/${id}`);
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

        if (diffInHours < 24) {
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } else if (diffInHours < 168) { // Less than a week
            return date.toLocaleDateString('en-US', { weekday: 'short' });
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    };

    return (
        <Layout user={auth.user}>
            <Head title="Messages" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8 px-4">
                <div className="max-w-5xl mx-auto">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                            <MessageCircle className="text-[#ef0d50]" />
                            Messages
                        </h1>
                        <p className="text-gray-600">
                            {conversations.length} {conversations.length === 1 ? 'conversation' : 'conversations'}
                        </p>
                    </motion.div>

                    {/* Search Bar */}
                    {conversations.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-6"
                        >
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={e => setSearchTerm(e.target.value)}
                                    placeholder="Search conversations..."
                                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#ef0d50] focus:border-[#ef0d50] shadow-lg"
                                />
                            </div>
                        </motion.div>
                    )}

                    {/* Conversations List */}
                    {filteredConversations.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white rounded-xl shadow-lg p-12 text-center"
                        >
                            <MessageCircle size={64} className="mx-auto text-gray-300 mb-4" />
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">
                                {searchTerm ? 'No conversations found' : 'No Messages Yet'}
                            </h2>
                            <p className="text-gray-600 mb-6">
                                {searchTerm 
                                    ? 'Try adjusting your search terms'
                                    : 'Start a conversation by contacting a boarding house owner from their listing page.'}
                            </p>
                            {!searchTerm && (
                                <button
                                    onClick={() => router.visit('/boarding-houses')}
                                    className="px-8 py-3 bg-[#ef0d50] text-white rounded-lg hover:bg-[#d00b45] transition font-semibold"
                                >
                                    Browse Boarding Houses
                                </button>
                            )}
                        </motion.div>
                    ) : (
                        <div className="space-y-3">
                            {filteredConversations.map((conversation, index) => (
                                <motion.div
                                    key={conversation.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.05 }}
                                    onClick={() => openConversation(conversation.id)}
                                    className="bg-white rounded-xl shadow-lg p-5 hover:shadow-xl transition cursor-pointer group"
                                >
                                    <div className="flex items-start gap-4">
                                        {/* Avatar */}
                                        <div className="flex-shrink-0 w-14 h-14 bg-gradient-to-br from-[#ef0d50] to-[#d00b45] rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                            {conversation.other_user.name.charAt(0).toUpperCase()}
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between mb-1">
                                                <div className="flex-1 min-w-0">
                                                    <h3 className="font-bold text-gray-800 group-hover:text-[#ef0d50] transition truncate">
                                                        {conversation.other_user.name}
                                                    </h3>
                                                    <div className="flex items-center gap-2 text-sm text-gray-600 mt-1">
                                                        <Home size={14} />
                                                        <span className="truncate">{conversation.boarding_house.name}</span>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2 ml-4">
                                                    {conversation.unread_count > 0 && (
                                                        <span className="px-2 py-1 bg-[#ef0d50] text-white text-xs font-bold rounded-full min-w-[24px] text-center">
                                                            {conversation.unread_count}
                                                        </span>
                                                    )}
                                                    <span className="text-xs text-gray-500 flex items-center gap-1">
                                                        <Clock size={12} />
                                                        {formatTime(conversation.updated_at)}
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Latest Message */}
                                            {conversation.latest_message ? (
                                                <p className={`text-sm truncate ${
                                                    conversation.unread_count > 0 
                                                        ? 'text-gray-800 font-semibold' 
                                                        : 'text-gray-600'
                                                }`}>
                                                    {conversation.latest_message.content}
                                                </p>
                                            ) : (
                                                <p className="text-sm text-gray-400 italic">No messages yet</p>
                                            )}
                                        </div>

                                        {/* Arrow Indicator */}
                                        <div className="flex-shrink-0 text-gray-400 group-hover:text-[#ef0d50] transition">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
