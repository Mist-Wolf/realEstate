import { Head, router } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    AlertCircle,
    Archive,
    Clock,
    Clock3,
    Home,
    MessageCircle,
    Search,
    Star,
    TrendingUp,
    Users,
} from 'lucide-react';
import { useState } from 'react';
import Layout from '../../layouts/Layout';

interface Message {
    id: number;
    content: string;
    created_at: string;
}

interface Conversation {
    id: number;
    property?: {
        id: number;
        title: string;
        type: 'rent' | 'sale';
    };
    boarding_house?: {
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
    priority?: 'high' | 'normal' | 'low';
    lead_status?: 'new' | 'contacted' | 'qualified' | 'negotiating' | 'closed';
    updated_at: string;
}

interface Props {
    auth: {
        user: any;
    };
    conversations: Conversation[];
    stats?: {
        total: number;
        unread: number;
        new_leads: number;
        avg_response_time: string;
    };
}

export default function AgentMessages({ auth, conversations, stats }: Props) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState<
        'all' | 'new' | 'follow-up' | 'archived'
    >('all');
    const [selectedConversations, setSelectedConversations] = useState<
        number[]
    >([]);
    const [showFilterMenu, setShowFilterMenu] = useState(false);

    // Calculate stats if not provided
    const calculatedStats = stats || {
        total: conversations.length,
        unread: conversations.filter((c) => c.unread_count > 0).length,
        new_leads: conversations.filter((c) => c.lead_status === 'new').length,
        avg_response_time: '2.5 hours',
    };

    const filteredConversations = conversations.filter((conv) => {
        const matchesSearch =
            (conv.boarding_house?.name || conv.property?.title || '')
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            conv.other_user.name
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            conv.other_user.email
                .toLowerCase()
                .includes(searchTerm.toLowerCase());

        const matchesFilter =
            filterStatus === 'all' ||
            (filterStatus === 'new' && conv.lead_status === 'new') ||
            (filterStatus === 'follow-up' && conv.unread_count > 0) ||
            (filterStatus === 'archived' && conv.status === 'archived');

        return matchesSearch && matchesFilter;
    });

    const openConversation = (id: number) => {
        router.visit(`/agent/conversations/${id}`);
    };

    const toggleSelectConversation = (id: number) => {
        setSelectedConversations((prev) =>
            prev.includes(id)
                ? prev.filter((cId) => cId !== id)
                : [...prev, id],
        );
    };

    const handleBulkArchive = () => {
        if (selectedConversations.length > 0) {
            // TODO: Implement bulk archive API call
            console.log('Archiving conversations:', selectedConversations);
            setSelectedConversations([]);
        }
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
            return date.toLocaleDateString('en-US', { weekday: 'short' });
        } else {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
            });
        }
    };

    const getLeadStatusColor = (status?: string) => {
        switch (status) {
            case 'new':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'contacted':
                return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'qualified':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'negotiating':
                return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'closed':
                return 'bg-green-100 text-green-800 border-green-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getPriorityIcon = (priority?: string) => {
        if (priority === 'high')
            return <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />;
        return null;
    };

    return (
        <Layout user={auth.user}>
            <Head title="Agent Messages" />

            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 px-4 py-8">
                <div className="mx-auto max-w-7xl">
                    {/* Header with Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h1 className="mb-2 flex items-center gap-3 text-2xl font-bold text-gray-800 sm:text-3xl md:text-4xl">
                                    <MessageCircle className="text-[#ef0d50]" />
                                    Client Messages
                                </h1>
                                <p className="text-xs text-gray-600 sm:text-sm md:text-base">
                                    Manage all your client communications
                                </p>
                            </div>
                        </div>

                        {/* Stats Cards */}
                        <div className="mb-6 grid grid-cols-2 gap-4 md:grid-cols-4">
                            <motion.div
                                whileHover={{ y: -2 }}
                                className="rounded-xl border-l-4 border-blue-500 bg-white p-4 shadow-md"
                            >
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs text-gray-600 sm:text-sm">
                                        Total Conversations
                                    </span>
                                    <Users className="h-5 w-5 text-blue-500" />
                                </div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {calculatedStats.total}
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -2 }}
                                className="rounded-xl border-l-4 border-red-500 bg-white p-4 shadow-md"
                            >
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs text-gray-600 sm:text-sm">
                                        Unread
                                    </span>
                                    <AlertCircle className="h-5 w-5 text-red-500" />
                                </div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {calculatedStats.unread}
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -2 }}
                                className="rounded-xl border-l-4 border-green-500 bg-white p-4 shadow-md"
                            >
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs text-gray-600 sm:text-sm">
                                        New Leads
                                    </span>
                                    <TrendingUp className="h-5 w-5 text-green-500" />
                                </div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {calculatedStats.new_leads}
                                </div>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -2 }}
                                className="rounded-xl border-l-4 border-purple-500 bg-white p-4 shadow-md"
                            >
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs text-gray-600 sm:text-sm">
                                        Avg Response
                                    </span>
                                    <Clock3 className="h-5 w-5 text-purple-500" />
                                </div>
                                <div className="text-2xl font-bold text-gray-800">
                                    {calculatedStats.avg_response_time}
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Search & Filter Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6"
                    >
                        <div className="rounded-xl bg-white p-4 shadow-lg">
                            <div className="flex flex-col gap-4 md:flex-row">
                                {/* Search */}
                                <div className="relative flex-1">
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
                                        placeholder="Search by name, property, or email..."
                                        className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pr-4 pl-12 text-sm focus:border-[#ef0d50] focus:ring-2 focus:ring-[#ef0d50]"
                                    />
                                </div>

                                {/* Filter Tabs */}
                                <div className="flex gap-2 overflow-x-auto">
                                    <button
                                        onClick={() => setFilterStatus('all')}
                                        className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition ${
                                            filterStatus === 'all'
                                                ? 'bg-[#ef0d50] text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        All ({conversations.length})
                                    </button>
                                    <button
                                        onClick={() => setFilterStatus('new')}
                                        className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition ${
                                            filterStatus === 'new'
                                                ? 'bg-[#ef0d50] text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        New Leads ({calculatedStats.new_leads})
                                    </button>
                                    <button
                                        onClick={() =>
                                            setFilterStatus('follow-up')
                                        }
                                        className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition ${
                                            filterStatus === 'follow-up'
                                                ? 'bg-[#ef0d50] text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        Follow-up ({calculatedStats.unread})
                                    </button>
                                    <button
                                        onClick={() =>
                                            setFilterStatus('archived')
                                        }
                                        className={`rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap transition ${
                                            filterStatus === 'archived'
                                                ? 'bg-[#ef0d50] text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        Archived
                                    </button>
                                </div>

                                {/* Bulk Actions */}
                                {selectedConversations.length > 0 && (
                                    <button
                                        onClick={handleBulkArchive}
                                        className="flex items-center gap-2 rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium whitespace-nowrap text-white transition hover:bg-gray-900"
                                    >
                                        <Archive size={16} />
                                        Archive ({selectedConversations.length})
                                    </button>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Conversations List */}
                    <div className="space-y-3">
                        {filteredConversations.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="rounded-xl bg-white p-12 text-center shadow-lg"
                            >
                                <MessageCircle className="mx-auto mb-4 h-16 w-16 text-gray-300" />
                                <h3 className="mb-2 text-xl font-semibold text-gray-800">
                                    {searchTerm
                                        ? 'No conversations found'
                                        : 'No messages yet'}
                                </h3>
                                <p className="text-gray-600">
                                    {searchTerm
                                        ? 'Try adjusting your search terms'
                                        : 'Client inquiries will appear here'}
                                </p>
                            </motion.div>
                        ) : (
                            <AnimatePresence>
                                {filteredConversations.map(
                                    (conversation, index) => (
                                        <motion.div
                                            key={conversation.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, x: -50 }}
                                            transition={{ delay: index * 0.05 }}
                                            className={`cursor-pointer rounded-xl border-2 bg-white shadow-md transition-all hover:shadow-xl ${
                                                conversation.unread_count > 0
                                                    ? 'border-[#ef0d50] bg-red-50/30'
                                                    : 'border-transparent hover:border-gray-200'
                                            }`}
                                        >
                                            <div className="p-5">
                                                <div className="flex items-start gap-4">
                                                    {/* Checkbox for bulk selection */}
                                                    <input
                                                        type="checkbox"
                                                        checked={selectedConversations.includes(
                                                            conversation.id,
                                                        )}
                                                        onChange={() =>
                                                            toggleSelectConversation(
                                                                conversation.id,
                                                            )
                                                        }
                                                        onClick={(e) =>
                                                            e.stopPropagation()
                                                        }
                                                        className="mt-1 h-4 w-4 rounded text-[#ef0d50] focus:ring-[#ef0d50]"
                                                    />

                                                    {/* Avatar */}
                                                    <div className="flex-shrink-0">
                                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] font-bold text-white">
                                                            {conversation.other_user.name
                                                                .charAt(0)
                                                                .toUpperCase()}
                                                        </div>
                                                    </div>

                                                    {/* Content */}
                                                    <div
                                                        className="min-w-0 flex-1"
                                                        onClick={() =>
                                                            openConversation(
                                                                conversation.id,
                                                            )
                                                        }
                                                    >
                                                        <div className="mb-2 flex items-start justify-between">
                                                            <div className="min-w-0 flex-1">
                                                                <div className="mb-1 flex items-center gap-2">
                                                                    <h3 className="truncate text-lg font-bold text-gray-800">
                                                                        {
                                                                            conversation
                                                                                .other_user
                                                                                .name
                                                                        }
                                                                    </h3>
                                                                    {getPriorityIcon(
                                                                        conversation.priority,
                                                                    )}
                                                                    {conversation.lead_status && (
                                                                        <span
                                                                            className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${getLeadStatusColor(conversation.lead_status)}`}
                                                                        >
                                                                            {
                                                                                conversation.lead_status
                                                                            }
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <div className="mb-2 flex items-center gap-2 text-sm text-gray-600">
                                                                    <Home
                                                                        size={
                                                                            14
                                                                        }
                                                                    />
                                                                    <span className="truncate">
                                                                        {conversation
                                                                            .property
                                                                            ?.title ||
                                                                            conversation
                                                                                .boarding_house
                                                                                ?.name}
                                                                    </span>
                                                                    {conversation.property && (
                                                                        <span
                                                                            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                                                                                conversation
                                                                                    .property
                                                                                    .type ===
                                                                                'rent'
                                                                                    ? 'bg-blue-100 text-blue-700'
                                                                                    : 'bg-green-100 text-green-700'
                                                                            }`}
                                                                        >
                                                                            {
                                                                                conversation
                                                                                    .property
                                                                                    .type
                                                                            }
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>

                                                            <div className="ml-4 flex items-center gap-3">
                                                                <div className="text-right">
                                                                    {conversation.unread_count >
                                                                        0 && (
                                                                        <div className="mb-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#ef0d50] text-xs font-bold text-white">
                                                                            {
                                                                                conversation.unread_count
                                                                            }
                                                                        </div>
                                                                    )}
                                                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                                                        <Clock
                                                                            size={
                                                                                12
                                                                            }
                                                                        />
                                                                        {formatTime(
                                                                            conversation.updated_at,
                                                                        )}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        {/* Latest Message Preview */}
                                                        {conversation.latest_message && (
                                                            <p className="mb-2 line-clamp-2 text-sm text-gray-600">
                                                                {
                                                                    conversation
                                                                        .latest_message
                                                                        .content
                                                                }
                                                            </p>
                                                        )}

                                                        {/* Quick Actions */}
                                                        <div className="flex items-center gap-2 border-t border-gray-100 pt-2">
                                                            <span className="text-xs text-gray-500">
                                                                {
                                                                    conversation
                                                                        .other_user
                                                                        .email
                                                                }
                                                            </span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ),
                                )}
                            </AnimatePresence>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
