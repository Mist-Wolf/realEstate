import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Clock, Home, MessageCircle, Search } from 'lucide-react';
import { useState } from 'react';
import Layout from '../../layouts/Layout';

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

    const filteredConversations = conversations.filter(
        (conv) =>
            conv.boarding_house.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            conv.other_user.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase()),
    );

    const openConversation = (id: number) => {
        router.visit(`/conversations/${id}`);
    };

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

        if (diffInHours < 24) {
            return date.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
            });
        } else if (diffInHours < 168) {
            // Less than a week
            return date.toLocaleDateString('en-US', { weekday: 'short' });
        } else {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
            });
        }
    };

    return (
        <Layout user={auth.user}>
            <Head title="Messages" />

            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 px-4 py-8">
                <div className="mx-auto max-w-5xl">
                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <h1 className="mb-2 flex items-center gap-3 text-4xl font-bold text-gray-800">
                            <MessageCircle className="text-[#ef0d50]" />
                            Messages
                        </h1>
                        <p className="text-gray-600">
                            {conversations.length}{' '}
                            {conversations.length === 1
                                ? 'conversation'
                                : 'conversations'}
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
                                <Search
                                    className="absolute top-1/2 left-4 -translate-y-1/2 text-gray-400"
                                    size={20}
                                />
                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(e) =>
                                        setSearchTerm(e.target.value)
                                    }
                                    placeholder="Search conversations..."
                                    className="w-full rounded-xl border border-gray-300 bg-white py-3 pr-4 pl-12 shadow-lg focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                />
                            </div>
                        </motion.div>
                    )}

                    {/* Conversations List */}
                    {filteredConversations.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="rounded-xl bg-white p-12 text-center shadow-lg"
                        >
                            <MessageCircle
                                size={64}
                                className="mx-auto mb-4 text-gray-300"
                            />
                            <h2 className="mb-2 text-2xl font-bold text-gray-800">
                                {searchTerm
                                    ? 'No conversations found'
                                    : 'No Messages Yet'}
                            </h2>
                            <p className="mb-6 text-gray-600">
                                {searchTerm
                                    ? 'Try adjusting your search terms'
                                    : 'Start a conversation by contacting a boarding house owner from their listing page.'}
                            </p>
                            {!searchTerm && (
                                <button
                                    onClick={() =>
                                        router.visit('/boarding-houses')
                                    }
                                    className="rounded-lg bg-[#ef0d50] px-8 py-3 font-semibold text-white transition hover:bg-[#d00b45]"
                                >
                                    Browse Boarding Houses
                                </button>
                            )}
                        </motion.div>
                    ) : (
                        <div className="space-y-3">
                            {filteredConversations.map(
                                (conversation, index) => (
                                    <motion.div
                                        key={conversation.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        onClick={() =>
                                            openConversation(conversation.id)
                                        }
                                        className="group cursor-pointer rounded-xl bg-white p-5 shadow-lg transition hover:shadow-xl"
                                    >
                                        <div className="flex items-start gap-4">
                                            {/* Avatar */}
                                            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#ef0d50] to-[#d00b45] text-xl font-bold text-white shadow-lg">
                                                {conversation.other_user.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </div>

                                            {/* Content */}
                                            <div className="min-w-0 flex-1">
                                                <div className="mb-1 flex items-start justify-between">
                                                    <div className="min-w-0 flex-1">
                                                        <h3 className="truncate font-bold text-gray-800 transition group-hover:text-[#ef0d50]">
                                                            {
                                                                conversation
                                                                    .other_user
                                                                    .name
                                                            }
                                                        </h3>
                                                        <div className="mt-1 flex items-center gap-2 text-sm text-gray-600">
                                                            <Home size={14} />
                                                            <span className="truncate">
                                                                {
                                                                    conversation
                                                                        .boarding_house
                                                                        .name
                                                                }
                                                            </span>
                                                        </div>
                                                    </div>
                                                    <div className="ml-4 flex items-center gap-2">
                                                        {conversation.unread_count >
                                                            0 && (
                                                            <span className="min-w-[24px] rounded-full bg-[#ef0d50] px-2 py-1 text-center text-xs font-bold text-white">
                                                                {
                                                                    conversation.unread_count
                                                                }
                                                            </span>
                                                        )}
                                                        <span className="flex items-center gap-1 text-xs text-gray-500">
                                                            <Clock size={12} />
                                                            {formatTime(
                                                                conversation.updated_at,
                                                            )}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Latest Message */}
                                                {conversation.latest_message ? (
                                                    <p
                                                        className={`truncate text-sm ${
                                                            conversation.unread_count >
                                                            0
                                                                ? 'font-semibold text-gray-800'
                                                                : 'text-gray-600'
                                                        }`}
                                                    >
                                                        {
                                                            conversation
                                                                .latest_message
                                                                .content
                                                        }
                                                    </p>
                                                ) : (
                                                    <p className="text-sm text-gray-400 italic">
                                                        No messages yet
                                                    </p>
                                                )}
                                            </div>

                                            {/* Arrow Indicator */}
                                            <div className="flex-shrink-0 text-gray-400 transition group-hover:text-[#ef0d50]">
                                                <svg
                                                    className="h-6 w-6"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M9 5l7 7-7 7"
                                                    />
                                                </svg>
                                            </div>
                                        </div>
                                    </motion.div>
                                ),
                            )}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}
