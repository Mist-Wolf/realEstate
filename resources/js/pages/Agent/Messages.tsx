import { Head, router } from '@inertiajs/react';
import Layout from '../../layouts/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, User, Home, Clock, Search, Filter, Star, Archive, CheckCircle, AlertCircle, Tag, MoreVertical, TrendingUp, Users, Clock3, Pin } from 'lucide-react';
import { useState } from 'react';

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
    const [filterStatus, setFilterStatus] = useState<'all' | 'new' | 'follow-up' | 'archived'>('all');
    const [selectedConversations, setSelectedConversations] = useState<number[]>([]);
    const [showFilterMenu, setShowFilterMenu] = useState(false);

    // Calculate stats if not provided
    const calculatedStats = stats || {
        total: conversations.length,
        unread: conversations.filter(c => c.unread_count > 0).length,
        new_leads: conversations.filter(c => c.lead_status === 'new').length,
        avg_response_time: '2.5 hours'
    };

    const filteredConversations = conversations.filter(conv => {
        const matchesSearch = 
            (conv.boarding_house?.name || conv.property?.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
            conv.other_user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            conv.other_user.email.toLowerCase().includes(searchTerm.toLowerCase());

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
        setSelectedConversations(prev =>
            prev.includes(id) ? prev.filter(cId => cId !== id) : [...prev, id]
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
            return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        } else if (diffInHours < 168) {
            return date.toLocaleDateString('en-US', { weekday: 'short' });
        } else {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        }
    };

    const getLeadStatusColor = (status?: string) => {
        switch (status) {
            case 'new': return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'contacted': return 'bg-purple-100 text-purple-800 border-purple-200';
            case 'qualified': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'negotiating': return 'bg-orange-100 text-orange-800 border-orange-200';
            case 'closed': return 'bg-green-100 text-green-800 border-green-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    const getPriorityIcon = (priority?: string) => {
        if (priority === 'high') return <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />;
        return null;
    };

    return (
        <Layout user={auth.user}>
            <Head title="Agent Messages" />

            <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 py-8 px-4">
                <div className="max-w-7xl mx-auto">
                    {/* Header with Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-8"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
                                    <MessageCircle className="text-[#ef0d50]" />
                                    Client Messages
                                </h1>
                                <p className="text-xs sm:text-sm md:text-base text-gray-600">
                                    Manage all your client communications
                                </p>
                            </div>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                            <motion.div
                                whileHover={{ y: -2 }}
                                className="bg-white rounded-xl shadow-md p-4 border-l-4 border-blue-500"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-600 text-xs sm:text-sm">Total Conversations</span>
                                    <Users className="w-5 h-5 text-blue-500" />
                                </div>
                                <div className="text-2xl font-bold text-gray-800">{calculatedStats.total}</div>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -2 }}
                                className="bg-white rounded-xl shadow-md p-4 border-l-4 border-red-500"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-600 text-xs sm:text-sm">Unread</span>
                                    <AlertCircle className="w-5 h-5 text-red-500" />
                                </div>
                                <div className="text-2xl font-bold text-gray-800">{calculatedStats.unread}</div>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -2 }}
                                className="bg-white rounded-xl shadow-md p-4 border-l-4 border-green-500"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-600 text-xs sm:text-sm">New Leads</span>
                                    <TrendingUp className="w-5 h-5 text-green-500" />
                                </div>
                                <div className="text-2xl font-bold text-gray-800">{calculatedStats.new_leads}</div>
                            </motion.div>

                            <motion.div
                                whileHover={{ y: -2 }}
                                className="bg-white rounded-xl shadow-md p-4 border-l-4 border-purple-500"
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-gray-600 text-xs sm:text-sm">Avg Response</span>
                                    <Clock3 className="w-5 h-5 text-purple-500" />
                                </div>
                                <div className="text-2xl font-bold text-gray-800">{calculatedStats.avg_response_time}</div>
                            </motion.div>
                        </div>
                    </motion.div>

                    {/* Search & Filter Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mb-6"
                    >
                        <div className="bg-white rounded-xl shadow-lg p-4">
                            <div className="flex flex-col md:flex-row gap-4">
                                {/* Search */}
                                <div className="relative flex-1">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={e => setSearchTerm(e.target.value)}
                                        placeholder="Search by name, property, or email..."
                                        className="w-full pl-12 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-[#ef0d50] focus:border-[#ef0d50] text-sm"
                                    />
                                </div>

                                {/* Filter Tabs */}
                                <div className="flex gap-2 overflow-x-auto">
                                    <button
                                        onClick={() => setFilterStatus('all')}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                                            filterStatus === 'all'
                                                ? 'bg-[#ef0d50] text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        All ({conversations.length})
                                    </button>
                                    <button
                                        onClick={() => setFilterStatus('new')}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                                            filterStatus === 'new'
                                                ? 'bg-[#ef0d50] text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        New Leads ({calculatedStats.new_leads})
                                    </button>
                                    <button
                                        onClick={() => setFilterStatus('follow-up')}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
                                            filterStatus === 'follow-up'
                                                ? 'bg-[#ef0d50] text-white'
                                                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                        }`}
                                    >
                                        Follow-up ({calculatedStats.unread})
                                    </button>
                                    <button
                                        onClick={() => setFilterStatus('archived')}
                                        className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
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
                                        className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-900 transition whitespace-nowrap"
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
                                className="bg-white rounded-xl shadow-lg p-12 text-center"
                            >
                                <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                                    {searchTerm ? 'No conversations found' : 'No messages yet'}
                                </h3>
                                <p className="text-gray-600">
                                    {searchTerm
                                        ? 'Try adjusting your search terms'
                                        : 'Client inquiries will appear here'}
                                </p>
                            </motion.div>
                        ) : (
                            <AnimatePresence>
                                {filteredConversations.map((conversation, index) => (
                                    <motion.div
                                        key={conversation.id}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, x: -50 }}
                                        transition={{ delay: index * 0.05 }}
                                        className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all cursor-pointer border-2 ${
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
                                                    checked={selectedConversations.includes(conversation.id)}
                                                    onChange={() => toggleSelectConversation(conversation.id)}
                                                    onClick={(e) => e.stopPropagation()}
                                                    className="mt-1 w-4 h-4 text-[#ef0d50] rounded focus:ring-[#ef0d50]"
                                                />

                                                {/* Avatar */}
                                                <div className="flex-shrink-0">
                                                    <div className="w-12 h-12 bg-gradient-to-br from-[#ef0d50] to-[#eb3a70] rounded-full flex items-center justify-center text-white font-bold">
                                                        {conversation.other_user.name.charAt(0).toUpperCase()}
                                                    </div>
                                                </div>

                                                {/* Content */}
                                                <div 
                                                    className="flex-1 min-w-0"
                                                    onClick={() => openConversation(conversation.id)}
                                                >
                                                    <div className="flex items-start justify-between mb-2">
                                                        <div className="flex-1 min-w-0">
                                                            <div className="flex items-center gap-2 mb-1">
                                                                <h3 className="text-lg font-bold text-gray-800 truncate">
                                                                    {conversation.other_user.name}
                                                                </h3>
                                                                {getPriorityIcon(conversation.priority)}
                                                                {conversation.lead_status && (
                                                                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getLeadStatusColor(conversation.lead_status)}`}>
                                                                        {conversation.lead_status}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                                                                <Home size={14} />
                                                                <span className="truncate">
                                                                    {conversation.property?.title || conversation.boarding_house?.name}
                                                                </span>
                                                                {conversation.property && (
                                                                    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${
                                                                        conversation.property.type === 'rent'
                                                                            ? 'bg-blue-100 text-blue-700'
                                                                            : 'bg-green-100 text-green-700'
                                                                    }`}>
                                                                        {conversation.property.type}
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="flex items-center gap-3 ml-4">
                                                            <div className="text-right">
                                                                {conversation.unread_count > 0 && (
                                                                    <div className="inline-flex items-center justify-center w-6 h-6 bg-[#ef0d50] text-white rounded-full text-xs font-bold mb-1">
                                                                        {conversation.unread_count}
                                                                    </div>
                                                                )}
                                                                <div className="flex items-center gap-1 text-xs text-gray-500">
                                                                    <Clock size={12} />
                                                                    {formatTime(conversation.updated_at)}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Latest Message Preview */}
                                                    {conversation.latest_message && (
                                                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">
                                                            {conversation.latest_message.content}
                                                        </p>
                                                    )}

                                                    {/* Quick Actions */}
                                                    <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
                                                        <span className="text-xs text-gray-500">
                                                            {conversation.other_user.email}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    );
}
