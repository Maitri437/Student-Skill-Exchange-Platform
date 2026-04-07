import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Search, Filter, Send, Loader2, User, X, AlertCircle } from 'lucide-react';
import type { SkillWithProfile, Skill } from '../types/database';

const CATEGORIES = [
  'All',
  'Programming',
  'Design',
  'Languages',
  'Music',
  'Sports',
  'Mathematics',
  'Writing',
  'Business',
  'Other',
];

export function BrowseSkills() {
  const { profile } = useAuth();
  const [skills, setSkills] = useState<SkillWithProfile[]>([]);
  const [filteredSkills, setFilteredSkills] = useState<SkillWithProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedSkill, setSelectedSkill] = useState<SkillWithProfile | null>(null);
  const [mySkills, setMySkills] = useState<Skill[]>([]);
  const [requestMessage, setRequestMessage] = useState('');
  const [selectedMySkill, setSelectedMySkill] = useState('');
  const [error, setError] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    loadSkills();
    loadMySkills();
  }, [profile]);

  useEffect(() => {
    filterSkills();
  }, [skills, searchTerm, selectedCategory]);

  const loadSkills = async () => {
    try {
      const { data, error } = await supabase
        .from('skills')
        .select('*, profiles(*)')
        .neq('user_id', profile?.id || '')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSkills((data as any) || []);
    } catch (error) {
      console.error('Error loading skills:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMySkills = async () => {
    if (!profile) return;

    try {
      const { data, error } = await supabase
        .from('skills')
        .select('*')
        .eq('user_id', profile.id)
        .eq('can_teach', true);

      if (error) throw error;
      setMySkills(data || []);
    } catch (error) {
      console.error('Error loading my skills:', error);
    }
  };

  const filterSkills = () => {
    let filtered = skills;

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((skill) => skill.category === selectedCategory);
    }

    if (searchTerm) {
      filtered = filtered.filter(
        (skill) =>
          skill.skill_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          skill.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          skill.profiles.full_name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredSkills(filtered);
  };

  const handleOpenRequestModal = (skill: SkillWithProfile) => {
    setSelectedSkill(skill);
    setRequestMessage('');
    setSelectedMySkill('');
    setError('');
    setShowRequestModal(true);
  };

  const handleCloseRequestModal = () => {
    setShowRequestModal(false);
    setSelectedSkill(null);
    setError('');
  };

  const handleSendRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSending(true);

    if (!profile || !selectedSkill) return;

    try {
      const { error } = await supabase.from('exchange_requests').insert({
        sender_id: profile.id,
        receiver_id: selectedSkill.user_id,
        sender_skill_id: selectedMySkill || null,
        receiver_skill_id: selectedSkill.id,
        message: requestMessage,
        status: 'pending',
      });

      if (error) throw error;

      handleCloseRequestModal();
      alert('Exchange request sent successfully!');
    } catch (error: any) {
      setError(error.message);
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Skills</h1>
          <p className="text-gray-600">Discover skills from students in your community</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search skills or students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full md:w-48 pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-gray-600">
              Showing {filteredSkills.length} {filteredSkills.length === 1 ? 'skill' : 'skills'}
            </span>
            {(searchTerm || selectedCategory !== 'All') && (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('All');
                }}
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                Clear filters
              </button>
            )}
          </div>
        </div>

        {filteredSkills.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSkills.map((skill) => (
              <div
                key={skill.id}
                className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all"
              >
                <div className="flex items-start space-x-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {skill.profiles.full_name}
                    </h3>
                    <p className="text-sm text-gray-500 truncate">{skill.profiles.university}</p>
                  </div>
                </div>

                <h4 className="text-lg font-semibold text-gray-900 mb-2">{skill.skill_name}</h4>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                    {skill.category}
                  </span>
                  <span className="px-3 py-1 bg-gray-200 text-gray-700 text-xs rounded-full font-medium">
                    {skill.proficiency_level}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{skill.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {skill.can_teach && (
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded font-medium">
                      Can Teach
                    </span>
                  )}
                  {skill.want_to_learn && (
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs rounded font-medium">
                      Want to Learn
                    </span>
                  )}
                </div>

                <button
                  onClick={() => handleOpenRequestModal(skill)}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Request</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No skills found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search or filters to find more skills
            </p>
          </div>
        )}
      </div>

      {showRequestModal && selectedSkill && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Send Exchange Request</h2>
              <button
                onClick={handleCloseRequestModal}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleSendRequest} className="p-6 space-y-5">
              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-1">Requesting:</h3>
                <p className="text-gray-700">
                  {selectedSkill.skill_name} from {selectedSkill.profiles.full_name}
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Offer Your Skill (Optional)
                </label>
                <select
                  value={selectedMySkill}
                  onChange={(e) => setSelectedMySkill(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a skill to offer...</option>
                  {mySkills.map((skill) => (
                    <option key={skill.id} value={skill.id}>
                      {skill.skill_name} ({skill.proficiency_level})
                    </option>
                  ))}
                </select>
                {mySkills.length === 0 && (
                  <p className="text-sm text-gray-500 mt-2">
                    You don't have any skills marked as "Can Teach"
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Message *
                </label>
                <textarea
                  required
                  value={requestMessage}
                  onChange={(e) => setRequestMessage(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Introduce yourself and explain why you'd like to learn this skill..."
                />
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseRequestModal}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={sending}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-md font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {sending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
