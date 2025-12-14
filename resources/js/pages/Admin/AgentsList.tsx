import { Head, Link } from '@inertiajs/react';
import { Mail, Phone, MapPin, Building } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';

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
                <h3 className="text-3xl font-bold text-white">Registered Agents</h3>
                <p className="text-gray-400 mt-1">View all property agents on the platform</p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-6 bg-gradient-to-br from-purple-500/20 to-purple-600/10 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30"
            >
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-purple-500 rounded-xl">
                        <Building className="text-white" size={24} />
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-white">{agents.length}</p>
                        <p className="text-gray-300 text-sm">Total Agents</p>
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {agents.length === 0 ? (
                    <div className="col-span-full text-center py-12 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 rounded-2xl border border-[#0a4d68]/30">
                        <p className="text-gray-400">No agents registered yet</p>
                    </div>
                ) : (
                    agents.map((agent, index) => (
                        <motion.div
                            key={agent.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden hover:shadow-purple-500/20 transition-all border border-[#0a4d68]/30"
                        >
                            <div className="bg-gradient-to-r from-[#0a4d68] to-[#001730] h-24"></div>
                            
                            <div className="relative px-6 pb-6">
                                <div className="flex justify-center -mt-12 mb-4">
                                    <img
                                        src={agent.image || '/images/default-avatar.png'}
                                        alt={agent.name}
                                        className="w-24 h-24 rounded-full border-4 border-[#001730] object-cover shadow-xl"
                                    />
                                </div>

                                <div className="text-center mb-4">
                                    <h4 className="text-xl font-semibold text-white">
                                        {agent.name}
                                    </h4>
                                    <p className="text-sm text-purple-400 font-semibold">Property Agent</p>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex items-center gap-2 text-gray-300 text-sm bg-white/5 rounded-lg p-2">
                                        <Mail size={16} className="text-blue-400" />
                                        <span className="truncate">{agent.email}</span>
                                    </div>

                                    <div className="flex items-center gap-2 text-gray-300 text-sm bg-white/5 rounded-lg p-2">
                                        <Phone size={16} className="text-green-400" />
                                        <span>{agent.phone}</span>
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t border-white/10">
                                        <div className="text-center flex-1">
                                            <p className="text-2xl font-bold text-white">
                                                {agent.properties_count}
                                            </p>
                                            <p className="text-xs text-gray-400">Properties</p>
                                        </div>
                                        <div className="text-center flex-1 border-l border-white/10">
                                            <p className="text-sm text-white">
                                                {agent.created_at}
                                            </p>
                                            <p className="text-xs text-gray-400">Joined</p>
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
                className="mt-6 bg-gradient-to-r from-purple-500/20 to-purple-600/10 border border-purple-500/30 p-4 rounded-xl backdrop-blur-sm"
            >
                <p className="text-sm text-gray-300">
                    <strong className="text-white">Total Agents:</strong> {agents.length}
                </p>
            </motion.div>
        </AdminLayout>
    );
}
