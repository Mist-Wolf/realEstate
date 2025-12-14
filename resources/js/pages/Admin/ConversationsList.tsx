import { Head } from '@inertiajs/react';
import { MessageSquare, Search, Eye, Users } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface Conversation {
    id: number;
    user_name: string;
    owner_name: string;
    boarding_house: string;
    subject: string;
    status: string;
    messages_count: number;
    last_message_at: string;
    created_at: string;
}

interface ConversationsListProps {
    conversations: Conversation[];
}

export default function ConversationsList({ conversations }: ConversationsListProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const filteredConversations = conversations.filter((conv) => {
        const matchesSearch =
            conv.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            conv.owner_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            conv.boarding_house.toLowerCase().includes(searchTerm.toLowerCase()) ||
            conv.subject.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || conv.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            active: 'bg-green-500/20 text-green-300 border-green-500/30',
            archived: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
            blocked: 'bg-red-500/20 text-red-300 border-red-500/30',
        };
        return colors[status] || 'bg-blue-500/20 text-blue-300 border-blue-500/30';
    };

    return (
        <AdminLayout>
            <Head title="Conversations Management" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h3 className="text-3xl font-bold text-white">Conversations Management</h3>
                <p className="text-gray-400 mt-1">Monitor and moderate platform conversations</p>
            </motion.div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500 rounded-xl">
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">{conversations.length}</p>
                            <p className="text-gray-300 text-sm">Total Conversations</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-gradient-to-br from-green-500/20 to-green-600/10 backdrop-blur-xl rounded-2xl p-6 border border-green-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-500 rounded-xl">
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {conversations.filter((c) => c.status === 'active').length}
                            </p>
                            <p className="text-gray-300 text-sm">Active Conversations</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-purple-500 rounded-xl">
                            <Users className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {conversations.reduce((sum, c) => sum + c.messages_count, 0)}
                            </p>
                            <p className="text-gray-300 text-sm">Total Messages</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6 flex flex-wrap gap-4 items-center"
            >
                <div className="relative flex-1 min-w-[300px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search conversations..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0a4d68]"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-[#0a4d68]"
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="archived">Archived</option>
                    <option value="blocked">Blocked</option>
                </select>
            </motion.div>

            {/* Conversations Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-[#0a4d68]/30"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#0a4d68] to-[#001730]">
                            <tr>
                                <th className="px-6 py-4 text-left text-white font-semibold">ID</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Participants</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Boarding House</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Subject</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Messages</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Status</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Last Activity</th>
                                <th className="px-6 py-4 text-center text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredConversations.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-6 py-12 text-center text-gray-400">
                                        No conversations found
                                    </td>
                                </tr>
                            ) : (
                                filteredConversations.map((conversation, index) => (
                                    <motion.tr
                                        key={conversation.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-gray-300">#{conversation.id}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs text-gray-400">Student:</span>
                                                    <span className="text-white font-medium text-sm">{conversation.user_name}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs text-gray-400">Owner:</span>
                                                    <span className="text-white font-medium text-sm">{conversation.owner_name}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-white">{conversation.boarding_house}</td>
                                        <td className="px-6 py-4 text-gray-300 max-w-xs truncate">{conversation.subject}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <MessageSquare size={16} className="text-blue-400" />
                                                <span className="text-white font-semibold">{conversation.messages_count}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(conversation.status)}`}
                                            >
                                                {conversation.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-300 text-sm">{conversation.last_message_at}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center">
                                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                                    <a
                                                        href={`/admin/conversations/${conversation.id}`}
                                                        className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors shadow-lg hover:shadow-blue-500/50"
                                                        title="View Conversation"
                                                    >
                                                        <Eye size={16} />
                                                    </a>
                                                </motion.div>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 bg-gradient-to-r from-blue-500/20 to-blue-600/10 border border-blue-500/30 p-4 rounded-xl backdrop-blur-sm"
            >
                <p className="text-sm text-gray-300">
                    <strong className="text-white">Total Conversations:</strong> {conversations.length} | 
                    <strong className="text-white ml-4">Active:</strong> {conversations.filter((c) => c.status === 'active').length} | 
                    <strong className="text-white ml-4">Total Messages:</strong> {conversations.reduce((sum, c) => sum + c.messages_count, 0)}
                </p>
            </motion.div>
        </AdminLayout>
    );
}
