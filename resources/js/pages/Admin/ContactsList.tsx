import { Head, router } from '@inertiajs/react';
import { Trash2, Mail, Phone, Calendar, MessageSquare, Search } from 'lucide-react';
import AdminLayout from '../../layouts/AdminLayout';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface Contact {
    id: number;
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
    created_at: string;
}

interface ContactsListProps {
    contacts: Contact[];
}

export default function ContactsList({ contacts }: ContactsListProps) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);

    const handleDelete = (contactId: number) => {
        if (confirm('Are you sure you want to delete this contact submission?')) {
            router.delete(`/admin/contacts/${contactId}`);
        }
    };

    const filteredContacts = contacts.filter(
        (contact) =>
            contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contact.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <AdminLayout>
            <Head title="Contact Submissions" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 flex justify-between items-center"
            >
                <div>
                    <h3 className="text-3xl font-bold text-white">Contact Submissions</h3>
                    <p className="text-gray-400 mt-1">Manage and respond to user inquiries</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search contacts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0a4d68]"
                        />
                    </div>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-br from-blue-500/20 to-blue-600/10 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30"
                >
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500 rounded-xl">
                            <Mail className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">{contacts.length}</p>
                            <p className="text-gray-300 text-sm">Total Submissions</p>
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
                            <Calendar className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {contacts.filter((c) => new Date(c.created_at).toDateString() === new Date().toDateString()).length}
                            </p>
                            <p className="text-gray-300 text-sm">Today's Submissions</p>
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
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {contacts.filter((c) => new Date(c.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
                            </p>
                            <p className="text-gray-300 text-sm">This Week</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-[#0a4d68]/30"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#0a4d68] to-[#001730]">
                            <tr>
                                <th className="px-6 py-4 text-left text-white font-semibold">S.no</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Name</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Contact</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Subject</th>
                                <th className="px-6 py-4 text-left text-white font-semibold">Date</th>
                                <th className="px-6 py-4 text-center text-white font-semibold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredContacts.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                                        No contact submissions found
                                    </td>
                                </tr>
                            ) : (
                                filteredContacts.map((contact, index) => (
                                    <motion.tr
                                        key={contact.id}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                        className="hover:bg-white/5 transition-colors cursor-pointer"
                                        onClick={() => setSelectedContact(contact)}
                                    >
                                        <td className="px-6 py-4 text-gray-300">{index + 1}</td>
                                        <td className="px-6 py-4">
                                            <span className="text-white font-medium">{contact.name}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                                    <Mail size={14} className="text-blue-400" />
                                                    {contact.email}
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                                    <Phone size={14} className="text-green-400" />
                                                    {contact.phone}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-300 max-w-xs truncate">{contact.subject}</td>
                                        <td className="px-6 py-4 text-gray-300 text-sm">{contact.created_at}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                                    <a
                                                        href={`mailto:${contact.email}`}
                                                        className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors shadow-lg hover:shadow-blue-500/50"
                                                        title="Reply via Email"
                                                        onClick={(e) => e.stopPropagation()}
                                                    >
                                                        <Mail size={16} />
                                                    </a>
                                                </motion.div>
                                                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDelete(contact.id);
                                                        }}
                                                        className="p-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors shadow-lg hover:shadow-red-500/50"
                                                        title="Delete"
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

            {/* Contact Detail Modal */}
            {selectedContact && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={() => setSelectedContact(null)}
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className="bg-gradient-to-br from-[#001730] to-[#002347] rounded-2xl p-8 max-w-2xl w-full border border-[#0a4d68]/30 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-2">{selectedContact.subject}</h3>
                                <p className="text-gray-400 text-sm">{selectedContact.created_at}</p>
                            </div>
                            <button
                                onClick={() => setSelectedContact(null)}
                                className="text-gray-400 hover:text-white transition-colors"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="space-y-4 mb-6">
                            <div>
                                <p className="text-gray-400 text-sm mb-1">From:</p>
                                <p className="text-white font-medium">{selectedContact.name}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="text-gray-400 text-sm mb-1">Email:</p>
                                    <p className="text-white">{selectedContact.email}</p>
                                </div>
                                <div>
                                    <p className="text-gray-400 text-sm mb-1">Phone:</p>
                                    <p className="text-white">{selectedContact.phone}</p>
                                </div>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm mb-1">Message:</p>
                                <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                                    <p className="text-white whitespace-pre-wrap">{selectedContact.message}</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <a
                                href={`mailto:${selectedContact.email}`}
                                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all text-center font-semibold"
                            >
                                Reply via Email
                            </a>
                            <button
                                onClick={() => {
                                    handleDelete(selectedContact.id);
                                    setSelectedContact(null);
                                }}
                                className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors font-semibold"
                            >
                                Delete
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AdminLayout>
    );
}
