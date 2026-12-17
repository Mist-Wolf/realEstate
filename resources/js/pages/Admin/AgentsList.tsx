import { Head } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Building, Mail, Phone } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';

interface Agent {
    id: number;
    name: string;
    email: string;
    phone: string;
    image: string | null;
    properties_count: number;
    created_at: string;
}

interface AgentsListProps {
    agents: Agent[];
}

export default function AgentsList({ agents }: AgentsListProps) {
    return (
        <AdminLayout>
            <Head title="Agents List" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h3 className="text-3xl font-bold text-white">
                    Registered Agents
                </h3>
                <p className="mt-1 text-gray-400">
                    View all property agents on the platform
                </p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-6 rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-500/20 to-purple-600/10 p-6 backdrop-blur-xl"
            >
                <div className="flex items-center gap-4">
                    <div className="rounded-xl bg-purple-500 p-3">
                        <Building className="text-white" size={24} />
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-white">
                            {agents.length}
                        </p>
                        <p className="text-sm text-gray-300">Total Agents</p>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {agents.length === 0 ? (
                    <div className="col-span-full rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 py-12 text-center">
                        <p className="text-gray-400">
                            No agents registered yet
                        </p>
                    </div>
                ) : (
                    agents.map((agent, index) => (
                        <motion.div
                            key={agent.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="overflow-hidden rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 shadow-2xl backdrop-blur-xl transition-all hover:shadow-purple-500/20"
                        >
                            <div className="h-24 bg-gradient-to-r from-[#0a4d68] to-[#001730]"></div>

                            <div className="relative px-6 pb-6">
                                <div className="-mt-12 mb-4 flex justify-center">
                                    <img
                                        src={
                                            agent.image ||
                                            '/images/default-avatar.png'
                                        }
                                        alt={agent.name}
                                        className="h-24 w-24 rounded-full border-4 border-[#001730] object-cover shadow-xl"
                                    />
                                </div>

                                <div className="mb-4 text-center">
                                    <h4 className="text-xl font-semibold text-white">
                                        {agent.name}
                                    </h4>
                                    <p className="text-sm font-semibold text-purple-400">
                                        Property Agent
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 rounded-lg bg-white/5 p-2 text-sm text-gray-300">
                                        <Mail
                                            size={16}
                                            className="text-blue-400"
                                        />
                                        <span className="truncate">
                                            {agent.email}
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-2 rounded-lg bg-white/5 p-2 text-sm text-gray-300">
                                        <Phone
                                            size={16}
                                            className="text-green-400"
                                        />
                                        <span>{agent.phone}</span>
                                    </div>

                                    <div className="flex items-center justify-between border-t border-white/10 pt-3">
                                        <div className="flex-1 text-center">
                                            <p className="text-2xl font-bold text-white">
                                                {agent.properties_count}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                Properties
                                            </p>
                                        </div>
                                        <div className="flex-1 border-l border-white/10 text-center">
                                            <p className="text-sm text-white">
                                                {agent.created_at}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                Joined
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))
                )}
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 rounded-xl border border-purple-500/30 bg-gradient-to-r from-purple-500/20 to-purple-600/10 p-4 backdrop-blur-sm"
            >
                <p className="text-sm text-gray-300">
                    <strong className="text-white">Total Agents:</strong>{' '}
                    {agents.length}
                </p>
            </motion.div>
        </AdminLayout>
    );
}
