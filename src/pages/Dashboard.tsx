import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { BookMarked, Users, Send, TrendingUp, Plus, ArrowRight, Loader2 } from 'lucide-react';
import type { Skill, ExchangeRequest } from '../types/database';

export function Dashboard() {
  const { profile } = useAuth();
  const [stats, setStats] = useState({
    mySkills: 0,
    exchangeRequests: 0,
    pendingRequests: 0,
    completedExchanges: 0,
  });
  const [recentSkills, setRecentSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [profile]);

  const loadDashboardData = async () => {
    if (!profile) return;

    try {
      const [skillsData, requestsData, recentSkillsData] = await Promise.all([
        supabase.from('skills').select('*', { count: 'exact' }).eq('user_id', profile.id),
        supabase
          .from('exchange_requests')
          .select('*', { count: 'exact' })
          .or(`sender_id.eq.${profile.id},receiver_id.eq.${profile.id}`),
        supabase
          .from('skills')
          .select('*')
          .eq('user_id', profile.id)
          .order('created_at', { ascending: false })
          .limit(3),
      ]);

      const mySkillsCount = skillsData.count || 0;
      const allRequests = requestsData.data || [];
      const pendingCount = allRequests.filter((r) => r.status === 'pending').length;
      const completedCount = allRequests.filter((r) => r.status === 'completed').length;

      setStats({
        mySkills: mySkillsCount,
        exchangeRequests: allRequests.length,
        pendingRequests: pendingCount,
        completedExchanges: completedCount,
      });

      setRecentSkills(recentSkillsData.data || []);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {profile?.full_name}!
          </h1>
          <p className="text-gray-600">Here's what's happening with your skill exchanges</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-blue-50 p-3 rounded-lg">
                <BookMarked className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{stats.mySkills}</span>
            </div>
            <h3 className="text-gray-600 font-medium">My Skills</h3>
            <Link to="/my-skills" className="text-blue-600 text-sm hover:underline mt-2 inline-block">
              Manage skills →
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-green-50 p-3 rounded-lg">
                <Send className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{stats.exchangeRequests}</span>
            </div>
            <h3 className="text-gray-600 font-medium">Total Requests</h3>
            <Link to="/requests" className="text-green-600 text-sm hover:underline mt-2 inline-block">
              View all →
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-yellow-50 p-3 rounded-lg">
                <TrendingUp className="w-6 h-6 text-yellow-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{stats.pendingRequests}</span>
            </div>
            <h3 className="text-gray-600 font-medium">Pending</h3>
            <Link to="/requests" className="text-yellow-600 text-sm hover:underline mt-2 inline-block">
              Review now →
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="bg-purple-50 p-3 rounded-lg">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{stats.completedExchanges}</span>
            </div>
            <h3 className="text-gray-600 font-medium">Completed</h3>
            <p className="text-purple-600 text-sm mt-2">Great progress!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Recent Skills</h2>
                <Link
                  to="/my-skills"
                  className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
                >
                  <span>View all</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {recentSkills.length > 0 ? (
                <div className="space-y-4">
                  {recentSkills.map((skill) => (
                    <div
                      key={skill.id}
                      className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-200 transition-all"
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{skill.skill_name}</h3>
                          <div className="flex flex-wrap gap-2 mb-2">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">
                              {skill.category}
                            </span>
                            <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs rounded-full font-medium">
                              {skill.proficiency_level}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm line-clamp-2">{skill.description}</p>
                        </div>
                        <div className="flex flex-col items-end space-y-1 ml-4">
                          {skill.can_teach && (
                            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded font-medium">
                              Can Teach
                            </span>
                          )}
                          {skill.want_to_learn && (
                            <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded font-medium">
                              Want to Learn
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookMarked className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">You haven't added any skills yet</p>
                  <Link
                    to="/my-skills"
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Your First Skill</span>
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl shadow-md p-6 text-white mb-6">
              <h3 className="text-xl font-semibold mb-3">Quick Actions</h3>
              <div className="space-y-3">
                <Link
                  to="/my-skills"
                  className="block w-full bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-3 transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <Plus className="w-5 h-5" />
                    <span className="font-medium">Add New Skill</span>
                  </div>
                </Link>
                <Link
                  to="/browse"
                  className="block w-full bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-3 transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5" />
                    <span className="font-medium">Browse Skills</span>
                  </div>
                </Link>
                <Link
                  to="/profile"
                  className="block w-full bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg p-3 transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <BookMarked className="w-5 h-5" />
                    <span className="font-medium">Edit Profile</span>
                  </div>
                </Link>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Getting Started</h3>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-3 h-3 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Complete your profile</p>
                    <p className="text-xs text-gray-500">Add university and major info</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Add your skills</p>
                    <p className="text-xs text-gray-500">Share what you can teach</p>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-3 h-3 bg-yellow-600 rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Browse and connect</p>
                    <p className="text-xs text-gray-500">Find peers to learn from</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
