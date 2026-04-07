import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Inbox, Send as SendIcon, CheckCircle, XCircle, Clock, Loader2, User } from 'lucide-react';

interface RequestWithDetails {
  id: string;
  sender_id: string;
  receiver_id: string;
  message: string;
  status: string;
  created_at: string;
  sender: {
    full_name: string;
    email: string;
    university: string;
  };
  receiver: {
    full_name: string;
    email: string;
    university: string;
  };
  sender_skill: {
    skill_name: string;
    category: string;
    proficiency_level: string;
  } | null;
  receiver_skill: {
    skill_name: string;
    category: string;
    proficiency_level: string;
  } | null;
}

export function ExchangeRequests() {
  const { profile } = useAuth();
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received');
  const [receivedRequests, setReceivedRequests] = useState<RequestWithDetails[]>([]);
  const [sentRequests, setSentRequests] = useState<RequestWithDetails[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRequests();
  }, [profile]);

  const loadRequests = async () => {
    if (!profile) return;

    try {
      const { data: received, error: receivedError } = await supabase
        .from('exchange_requests')
        .select(
          `
          *,
          sender:profiles!exchange_requests_sender_id_fkey(full_name, email, university),
          receiver:profiles!exchange_requests_receiver_id_fkey(full_name, email, university),
          sender_skill:skills!exchange_requests_sender_skill_id_fkey(skill_name, category, proficiency_level),
          receiver_skill:skills!exchange_requests_receiver_skill_id_fkey(skill_name, category, proficiency_level)
        `
        )
        .eq('receiver_id', profile.id)
        .order('created_at', { ascending: false });

      if (receivedError) throw receivedError;

      const { data: sent, error: sentError } = await supabase
        .from('exchange_requests')
        .select(
          `
          *,
          sender:profiles!exchange_requests_sender_id_fkey(full_name, email, university),
          receiver:profiles!exchange_requests_receiver_id_fkey(full_name, email, university),
          sender_skill:skills!exchange_requests_sender_skill_id_fkey(skill_name, category, proficiency_level),
          receiver_skill:skills!exchange_requests_receiver_skill_id_fkey(skill_name, category, proficiency_level)
        `
        )
        .eq('sender_id', profile.id)
        .order('created_at', { ascending: false });

      if (sentError) throw sentError;

      setReceivedRequests((received as any) || []);
      setSentRequests((sent as any) || []);
    } catch (error) {
      console.error('Error loading requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (requestId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('exchange_requests')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', requestId);

      if (error) throw error;

      await loadRequests();
    } catch (error) {
      console.error('Error updating request:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: {
        bg: 'bg-yellow-100',
        text: 'text-yellow-700',
        icon: Clock,
        label: 'Pending',
      },
      accepted: {
        bg: 'bg-green-100',
        text: 'text-green-700',
        icon: CheckCircle,
        label: 'Accepted',
      },
      rejected: {
        bg: 'bg-red-100',
        text: 'text-red-700',
        icon: XCircle,
        label: 'Rejected',
      },
      completed: {
        bg: 'bg-blue-100',
        text: 'text-blue-700',
        icon: CheckCircle,
        label: 'Completed',
      },
    };

    const badge = badges[status as keyof typeof badges] || badges.pending;
    const Icon = badge.icon;

    return (
      <span
        className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${badge.bg} ${badge.text}`}
      >
        <Icon className="w-3 h-3" />
        <span>{badge.label}</span>
      </span>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const activeRequests = activeTab === 'received' ? receivedRequests : sentRequests;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Exchange Requests</h1>
          <p className="text-gray-600">Manage your skill exchange requests</p>
        </div>

        <div className="bg-white rounded-xl shadow-md border border-gray-100 mb-6">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => setActiveTab('received')}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'received'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <Inbox className="w-5 h-5" />
                <span>Received ({receivedRequests.length})</span>
              </div>
            </button>
            <button
              onClick={() => setActiveTab('sent')}
              className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
                activeTab === 'sent'
                  ? 'text-blue-600 border-b-2 border-blue-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <SendIcon className="w-5 h-5" />
                <span>Sent ({sentRequests.length})</span>
              </div>
            </button>
          </div>
        </div>

        {activeRequests.length > 0 ? (
          <div className="space-y-4">
            {activeRequests.map((request) => (
              <div
                key={request.id}
                className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <User className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900">
                        {activeTab === 'received'
                          ? request.sender.full_name
                          : request.receiver.full_name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {activeTab === 'received'
                          ? request.sender.university || request.sender.email
                          : request.receiver.university || request.receiver.email}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{formatDate(request.created_at)}</p>
                    </div>
                  </div>
                  {getStatusBadge(request.status)}
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  {request.sender_skill && (
                    <div className="bg-green-50 rounded-lg p-4 border border-green-100">
                      <p className="text-xs font-medium text-green-700 mb-1">Offering</p>
                      <p className="font-semibold text-gray-900">{request.sender_skill.skill_name}</p>
                      <div className="flex gap-2 mt-2">
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                          {request.sender_skill.category}
                        </span>
                        <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">
                          {request.sender_skill.proficiency_level}
                        </span>
                      </div>
                    </div>
                  )}

                  {request.receiver_skill && (
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-100">
                      <p className="text-xs font-medium text-blue-700 mb-1">Requesting</p>
                      <p className="font-semibold text-gray-900">{request.receiver_skill.skill_name}</p>
                      <div className="flex gap-2 mt-2">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                          {request.receiver_skill.category}
                        </span>
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                          {request.receiver_skill.proficiency_level}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {request.message && (
                  <div className="bg-gray-50 rounded-lg p-4 mb-4">
                    <p className="text-sm text-gray-700 leading-relaxed">{request.message}</p>
                  </div>
                )}

                {activeTab === 'received' && request.status === 'pending' && (
                  <div className="flex space-x-3">
                    <button
                      onClick={() => handleUpdateStatus(request.id, 'accepted')}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span>Accept</span>
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(request.id, 'rejected')}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                    >
                      <XCircle className="w-4 h-4" />
                      <span>Reject</span>
                    </button>
                  </div>
                )}

                {activeTab === 'received' && request.status === 'accepted' && (
                  <button
                    onClick={() => handleUpdateStatus(request.id, 'completed')}
                    className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Mark as Completed</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            {activeTab === 'received' ? (
              <>
                <Inbox className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No received requests</h3>
                <p className="text-gray-600">
                  When students request to exchange skills with you, they'll appear here
                </p>
              </>
            ) : (
              <>
                <SendIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No sent requests</h3>
                <p className="text-gray-600">
                  Start browsing skills and send exchange requests to connect with other students
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
