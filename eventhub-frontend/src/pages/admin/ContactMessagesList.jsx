import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { FiTrash2, FiMail, FiCalendar } from 'react-icons/fi';

const ContactMessagesList = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);

  const fetchMessages = () => {
    setLoading(true);
    api.get('/admin/contact-messages')
      .then(res => setMessages(res.data))
      .catch(() => toast.error('Failed to load messages'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    setDeleting(id);
    try {
      await api.delete(`/admin/contact-messages/${id}`);
      toast.success('Message deleted.');
      fetchMessages();
    } catch (e) {
      toast.error('Failed to delete message.');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-6 fade-in">
      <div>
        <h1 className="text-2xl font-extrabold text-neutral-900">User Messages</h1>
        <p className="text-neutral-500 text-sm mt-1">Feedback and queries submitted via Contact Us form</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array(3).fill(0).map((_, i) => (
            <div key={i} className="h-28 rounded-2xl bg-neutral-100 animate-pulse" />
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-neutral-200 rounded-2xl">
          <p className="text-neutral-400">No messages found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {messages.map(msg => (
            <div key={msg.id} className="bg-white border border-neutral-100 rounded-2xl p-6 shadow-card hover:shadow-card-hover transition-shadow space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="font-bold text-neutral-900">{msg.name}</h3>
                  <p className="text-xs text-neutral-500 flex items-center gap-1.5">
                    <FiMail className="h-3.5 w-3.5" /> {msg.email}
                  </p>
                  <p className="text-xs text-neutral-400 flex items-center gap-1.5">
                    <FiCalendar className="h-3.5 w-3.5" /> {new Date(msg.submittedAt).toLocaleString()}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete(msg.id)}
                  disabled={deleting === msg.id}
                  className="p-2 text-neutral-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                >
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
              <hr className="border-neutral-100" />
              <p className="text-sm text-neutral-600 leading-relaxed whitespace-pre-line bg-neutral-50 p-4 rounded-xl">
                {msg.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ContactMessagesList;
