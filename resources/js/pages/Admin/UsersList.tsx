import { Head, Link, router } from '@inertiajs/react';
import { Trash2, Eye, Search, Shield } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';

interface User {
    id: number;
    name: string;
    email: string;
    role: string;
    email_verified_at: string | null;
    created_at: string;
}

interface UsersListProps {
    users: User[];
}

export default function UsersList({ users }: UsersListProps) {
    const handleDelete = (userId: number) => {
        if (confirm('Are you sure you want to delete this user? This will also delete all their properties.')) {
            router.delete(`/admin/users/${userId}`);
        }
    };

    const handleRoleChange = (userId: number, currentRole: string) => {
        const roles = ['student', 'agent', 'admin'];
        const newRole = prompt(`Change user role. Current: ${currentRole}. Enter new role (student/agent/admin):`, currentRole);
        
        if (newRole && roles.includes(newRole.toLowerCase()) && newRole.toLowerCase() !== currentRole) {
            if (confirm(`Are you sure you want to change this user's role to ${newRole}?`)) {
                router.put(`/admin/users/${userId}/role`, { role: newRole.toLowerCase() });
            }
        }
    };

    const getRoleBadgeColor = (role: string) => {
        const colors: Record<string, string> = {
            admin: 'bg-red-500/20 text-red-300 border-red-500/30',
            agent: 'bg-purple-500/20 text-purple-300 border-purple-500/30',
            student: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
        };
        return colors[role] || 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    };

    return (
        <AdminLayout>
            <Head title="Users List" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 flex justify-between items-center"
            >
                <div>
                    <h3 className="text-3xl font-bold text-white">All Users</h3>
                    <p className="text-gray-400 mt-1">Manage and monitor registered users</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search users..."
                            className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#ef0d50]"
                        />
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-[#ef0d50]/30"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#ef0d50] to-[#eb3a70]">
                            <tr>
                                <th className="px-6 py-4 text-left text-white font-semibold">ID</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Name</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Email</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Role</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Verified</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Registered</th>
                                <th className="px-6 py-4 text-center text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {users.length === 0 ? (
                                <tr>
                                    <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                                        No users found
                                    </td>
                                </tr>
                            ) : (
                                users.map((user, index) => (
                                    <motion.tr
                                        key={user.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="hover:bg-white/5 transition-colors"
                                    >
                                        <td className="px-6 py-4 text-gray-300">#{user.id}</td>
                                        <td className="px-6 py-4">
                                            <span className="text-white font-medium">{user.name}</span>
                                        </td>
                                        <td className="px-6 py-4 text-gray-300">{user.email}</td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => handleRoleChange(user.id, user.role)}
                                                className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRoleBadgeColor(user.role)} hover:opacity-80 transition-opacity cursor-pointer`}
                                                title="Click to change role"
                                            >
                                                {user.role}
                                            </button>
                                        </td>
                                        <td className="px-6 py-4">
                                            {user.email_verified_at ? (
                                                <span className="px-3 py-1 bg-green-500/20 text-green-300 border border-green-500/30 rounded-full text-xs font-semibold">
                                                    ✓ Verified
                                                </span>
                                            ) : (
                                                <span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 rounded-full text-xs font-semibold">
                                                    Unverified
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-gray-300">
                                            {user.created_at}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                                    <button
                                                        onClick={() => handleRoleChange(user.id, user.role)}
                                                        className="p-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg transition-colors shadow-lg hover:shadow-purple-500/50"
                                                        title="Change Role"
                                                    >
                                                        <Shield size={16} />
                                                    </button>
                                                </motion.div>
                                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                                    <button
                                                        onClick={() => handleDelete(user.id)}
                                                        className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors shadow-lg hover:shadow-red-500/50"
                                                        title="Delete User"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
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
                transition={{ delay: 0.4 }}
                className="mt-6 bg-gradient-to-r from-blue-500/20 to-blue-600/10 border border-blue-500/30 p-4 rounded-xl backdrop-blur-sm"
            >
                <p className="text-sm text-gray-300">
                    <strong className="text-white">Total Users:</strong> {users.length}
                </p>
            </motion.div>
        </AdminLayout>
    );
}
