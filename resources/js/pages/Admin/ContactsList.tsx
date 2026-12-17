import { Head, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    Calendar,
    Mail,
    MessageSquare,
    Phone,
    Search,
    Trash2,
} from 'lucide-react';
import { useState } from 'react';
import AdminLayout from '../../layouts/AdminLayout';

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
    const [selectedContact, setSelectedContact] = useState<Contact | null>(
        null,
    );

    const handleDelete = (contactId: number) => {
        if (
            confirm('Are you sure you want to delete this contact submission?')
        ) {
            router.delete(`/admin/contacts/${contactId}`);
        }
    };

    const filteredContacts = contacts.filter(
        (contact) =>
            contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contact.subject.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
        <AdminLayout>
            <Head title="Contact Submissions" />

            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 flex items-center justify-between"
            >
                <div>
                    <h3 className="text-3xl font-bold text-white">
                        Contact Submissions
                    </h3>
                    <p className="mt-1 text-gray-400">
                        Manage and respond to user inquiries
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Search
                            className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400"
                            size={18}
                        />
                        <input
                            type="text"
                            placeholder="Search contacts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="rounded-lg border border-white/10 bg-white/5 py-2 pr-4 pl-10 text-white placeholder-gray-400 focus:ring-2 focus:ring-[#0a4d68] focus:outline-none"
                        />
                    </div>
                </div>
            </motion.div>

            <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-500/20 to-blue-600/10 p-6 backdrop-blur-xl"
                >
                    <div className="flex items-center gap-4">
                        <div className="rounded-xl bg-blue-500 p-3">
                            <Mail className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {contacts.length}
                            </p>
                            <p className="text-sm text-gray-300">
                                Total Submissions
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
                            <Calendar className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {
                                    contacts.filter(
                                        (c) =>
                                            new Date(
                                                c.created_at,
                                            ).toDateString() ===
                                            new Date().toDateString(),
                                    ).length
                                }
                            </p>
                            <p className="text-sm text-gray-300">
                                Today's Submissions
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
                            <MessageSquare className="text-white" size={24} />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-white">
                                {
                                    contacts.filter(
                                        (c) =>
                                            new Date(c.created_at) >
                                            new Date(
                                                Date.now() -
                                                    7 * 24 * 60 * 60 * 1000,
                                            ),
                                    ).length
                                }
                            </p>
                            <p className="text-sm text-gray-300">This Week</p>
                        </div>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="overflow-hidden rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730]/80 to-[#002347]/80 shadow-2xl backdrop-blur-xl"
            >
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gradient-to-r from-[#0a4d68] to-[#001730]">
                            <tr>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    S.no
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Name
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Contact
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Subject
                                </th>
                                <th className="px-6 py-4 text-left font-semibold text-white">
                                    Date
                                </th>
                                <th className="px-6 py-4 text-center font-semibold text-white">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredContacts.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={6}
                                        className="px-6 py-12 text-center text-gray-400"
                                    >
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
                                        className="cursor-pointer transition-colors hover:bg-white/5"
                                        onClick={() =>
                                            setSelectedContact(contact)
                                        }
                                    >
                                        <td className="px-6 py-4 text-gray-300">
                                            {index + 1}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="font-medium text-white">
                                                {contact.name}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-1">
                                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                                    <Mail
                                                        size={14}
                                                        className="text-blue-400"
                                                    />
                                                    {contact.email}
                                                </div>
                                                <div className="flex items-center gap-2 text-sm text-gray-300">
                                                    <Phone
                                                        size={14}
                                                        className="text-green-400"
                                                    />
                                                    {contact.phone}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="max-w-xs truncate px-6 py-4 text-gray-300">
                                            {contact.subject}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-300">
                                            {contact.created_at}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <a
                                                        href={`mailto:${contact.email}`}
                                                        className="rounded-lg bg-blue-600 p-2 text-white shadow-lg transition-colors hover:bg-blue-500 hover:shadow-blue-500/50"
                                                        title="Reply via Email"
                                                        onClick={(e) =>
                                                            e.stopPropagation()
                                                        }
                                                    >
                                                        <Mail size={16} />
                                                    </a>
                                                </motion.div>
                                                <motion.div
                                                    whileHover={{ scale: 1.1 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleDelete(
                                                                contact.id,
                                                            );
                                                        }}
                                                        className="rounded-lg bg-red-600 p-2 text-white shadow-lg transition-colors hover:bg-red-500 hover:shadow-red-500/50"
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
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedContact(null)}
                >
                    <motion.div
                        initial={{ scale: 0.9, y: 20 }}
                        animate={{ scale: 1, y: 0 }}
                        exit={{ scale: 0.9, y: 20 }}
                        className="w-full max-w-2xl rounded-2xl border border-[#0a4d68]/30 bg-gradient-to-br from-[#001730] to-[#002347] p-8 shadow-2xl"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="mb-6 flex items-start justify-between">
                            <div>
                                <h3 className="mb-2 text-2xl font-bold text-white">
                                    {selectedContact.subject}
                                </h3>
                                <p className="text-sm text-gray-400">
                                    {selectedContact.created_at}
                                </p>
                            </div>
                            <button
                                onClick={() => setSelectedContact(null)}
                                className="text-gray-400 transition-colors hover:text-white"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="mb-6 space-y-4">
                            <div>
                                <p className="mb-1 text-sm text-gray-400">
                                    From:
                                </p>
                                <p className="font-medium text-white">
                                    {selectedContact.name}
                                </p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <p className="mb-1 text-sm text-gray-400">
                                        Email:
                                    </p>
                                    <p className="text-white">
                                        {selectedContact.email}
                                    </p>
                                </div>
                                <div>
                                    <p className="mb-1 text-sm text-gray-400">
                                        Phone:
                                    </p>
                                    <p className="text-white">
                                        {selectedContact.phone}
                                    </p>
                                </div>
                            </div>
                            <div>
                                <p className="mb-1 text-sm text-gray-400">
                                    Message:
                                </p>
                                <div className="rounded-lg border border-white/10 bg-white/5 p-4">
                                    <p className="whitespace-pre-wrap text-white">
                                        {selectedContact.message}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <a
                                href={`mailto:${selectedContact.email}`}
                                className="flex-1 rounded-lg bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-center font-semibold text-white transition-all hover:shadow-lg hover:shadow-blue-500/50"
                            >
                                Reply via Email
                            </a>
                            <button
                                onClick={() => {
                                    handleDelete(selectedContact.id);
                                    setSelectedContact(null);
                                }}
                                className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-red-500"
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
