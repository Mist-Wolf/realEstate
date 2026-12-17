import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Eye, MessageSquare, Search, Users } from 'lucide-react';
import { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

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

export default function ConversationsList({
    conversations,
}: ConversationsListProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('all');

    const filteredConversations = conversations.filter((conv) => {
        const matchesSearch =
            conv.user_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            conv.owner_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            conv.boarding_house
                .toLowerCase()
                .includes(searchTerm.toLowerCase()) ||
            conv.subject.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus =
            statusFilter === 'all' || conv.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            active: 'bg-green-500/20 text-green-300 border-green-500/30',
            archived: 'bg-gray-500/20 text-gray-300 border-gray-500/30',
            blocked: 'bg-red-500/20 text-red-300 border-red-500/30',
        };
        return (
            colors[status] || 'bg-blue-500/20 text-blue-300 border-blue-500/30'
        );
    };

    return (
        <AdminLayout>
            <Head title="Conversations Management" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h3 className="text-3xl font-bold text-white">
                    Conversations Management
                </h3>
                <p className="mt-1 text-gray-400">
                    Monitor and moderate platform conversations
                </p>
            </motion.div>

            {/* Stats Cards */}
            <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/20 to-blue-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-blue-500 p-3">
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {conversations.length}
                            </p>
                            <p className="text-sm text-gray-300">
                                Total Conversations
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-green-500/30 bg-gradient-to-br from-green-500/20 to-green-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-green-500 p-3">
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {
                                    conversations.filter(
                                        (c) => c.status === 'active',
                                    ).length
                                }
                            </p>
                            <p className="text-sm text-gray-300">
                                Active Conversations
                            </p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-500/20 to-purple-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-purple-500 p-3">
                            <Users className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {conversations.reduce(
                                    (sum, c) => sum + c.messages_count,
                                    0,
                                )}
                            </p>
                            <p className="text-sm text-gray-300">
                                Total Messages
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Filters */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6 flex flex-wrap items-center gap-4"
            >
                <div className="relative min-w-[300px] flex-1">
                    <Search
                        className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                        size={18}
                    />
                    <input
                        type="text"
                        placeholder="Search conversations..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#0a4d68] focus:outline-none"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-white focus:ring-2 focus:ring-[#0a4d68] focus:outline-none"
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
                className="overflow-hidden rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 shadow-2xl backdrop-blur-xl"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#0a4d68] to-[#001730]">
                            <tr>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    ID
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Participants
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Boarding House
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Subject
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Messages
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Status
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Last Activity
                                </th>
                                <th className="px-6 py-4 text-center font-semibold text-white">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredConversations.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={8}
                                        className="px-6 py-12 text-center text-gray-400"
                                    >
                                        No conversations found
                                    </td>
                                </tr>
                            ) : (
                                filteredConversations.map(
                                    (conversation, index) => (
                                        <motion.tr
                                            key={conversation.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="transition-colors hover:bg-white/5"
                                        >
                                            <td className="px-6 py-4 text-gray-300">
                                                #{conversation.id}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex flex-col gap-1">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs text-gray-400">
                                                            Student:
                                                        </span>
                                                        <span className="text-sm font-medium text-white">
                                                            {
                                                                conversation.user_name
                                                            }
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-xs text-gray-400">
                                                            Owner:
                                                        </span>
                                                        <span className="text-sm font-medium text-white">
                                                            {
                                                                conversation.owner_name
                                                            }
                                                        </span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-white">
                                                {conversation.boarding_house}
                                            </td>
                                            <td className="max-w-xs truncate px-6 py-4 text-gray-300">
                                                {conversation.subject}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-2">
                                                    <MessageSquare
                                                        size={16}
                                                        className="text-blue-400"
                                                    />
                                                    <span className="font-semibold text-white">
                                                        {
                                                            conversation.messages_count
                                                        }
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span
                                                    className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusColor(conversation.status)}`}
                                                >
                                                    {conversation.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-300">
                                                {conversation.last_message_at}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center justify-center">
                                                    <motion.div
                                                        whileHover={{
                                                            scale: 1.1,
                                                        }}
                                                        whileTap={{
                                                            scale: 0.95,
                                                        }}
                                                    >
                                                        <a
                                                            href={`/admin/conversations/${conversation.id}`}
                                                            className="rounded-lg bg-blue-600 p-2 text-white shadow-lg transition-colors hover:bg-blue-500 hover:shadow-blue-500/50"
                                                            title="View Conversation"
                                                        >
                                                            <Eye size={16} />
                                                        </a>
                                                    </motion.div>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    ),
                                )
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 rounded-xl border border-blue-500/30 bg-gradient-to-r from-blue-500/20 to-blue-600/10 p-4 backdrop-blur-sm"
            >
                <p className="text-sm text-gray-300">
                    <strong className="text-white">Total Conversations:</strong>{' '}
                    {conversations.length} |
                    <strong className="ml-4 text-white">Active:</strong>{' '}
                    {conversations.filter((c) => c.status === 'active').length}{' '}
                    |
                    <strong className="ml-4 text-white">Total Messages:</strong>{' '}
                    {conversations.reduce(
                        (sum, c) => sum + c.messages_count,
                        0,
                    )}
                </p>
            </motion.div>
        </AdminLayout>
    );
}
