import { Head, Link } from '@inertiajs/react';
import AdminLayout from '../../layouts/AdminLayout';

export default function ConversationDetail({
    conversation,
}: {
    conversation: Record<string, unknown>;
}) {
    return (
        <AdminLayout>
            <Head title="Conversation" />
            <div className="p-8">
                <h1 className="text-3xl font-bold text-white">Conversation</h1>
                <p className="mt-4 text-gray-300">
                    Conversation #{String(conversation.id ?? '')}
                </p>
                <Link
                    href="/admin/conversations"
                    className="mt-6 inline-block rounded bg-blue-600 px-5 py-2 text-white"
                >
                    Back to Conversations
                </Link>
            </div>
        </AdminLayout>
    );
}
