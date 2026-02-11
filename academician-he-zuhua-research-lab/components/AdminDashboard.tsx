
import React, { useState } from 'react';
import { Plus, Trash2, Edit, Save, X, UserPlus, Image as ImageIcon, FileText, Settings, Layout, Users } from 'lucide-react';
import { TeamMember } from '../types';

interface AdminDashboardProps {
  members: TeamMember[];
  onAddMember: (member: TeamMember) => void;
  onDeleteMember: (id: string) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ members, onAddMember, onDeleteMember, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'team' | 'content' | 'settings'>('team');
  const [newMember, setNewMember] = useState<Partial<TeamMember>>({
    name: '',
    role: '',
    email: '',
    photoUrl: 'https://picsum.photos/seed/new/400/400'
  });

  const handleAdd = () => {
    if (newMember.name && newMember.role && newMember.email) {
      onAddMember({
        id: Date.now().toString(),
        name: newMember.name!,
        role: newMember.role!,
        email: newMember.email!,
        photoUrl: newMember.photoUrl || 'https://picsum.photos/seed/default/400/400'
      });
      setNewMember({ name: '', role: '', email: '', photoUrl: 'https://picsum.photos/seed/new/400/400' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b border-slate-200 pb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">Admin Control Panel</h1>
          <p className="text-slate-500">Manage your research group presence</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50">
            <Settings className="w-4 h-4 mr-2" /> Site Settings
          </button>
          <button 
            onClick={onLogout}
            className="text-sm font-semibold text-red-600 bg-red-50 px-4 py-2 rounded-lg hover:bg-red-100 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="flex space-x-1 bg-slate-100 p-1 rounded-xl mb-8 w-fit">
        <button 
          onClick={() => setActiveTab('team')}
          className={`px-6 py-2 rounded-lg text-sm font-bold flex items-center transition-all ${
            activeTab === 'team' ? 'bg-white shadow-sm text-sky-600' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Users className="w-4 h-4 mr-2" /> Team Management
        </button>
        <button 
          onClick={() => setActiveTab('content')}
          className={`px-6 py-2 rounded-lg text-sm font-bold flex items-center transition-all ${
            activeTab === 'content' ? 'bg-white shadow-sm text-sky-600' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <Layout className="w-4 h-4 mr-2" /> Page Content
        </button>
      </div>

      {activeTab === 'team' ? (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Plus className="w-5 h-5 mr-2 text-sky-600" />
                Quick Stats
              </h3>
              <div className="space-y-4">
                <div className="bg-sky-50 p-4 rounded-xl">
                  <p className="text-xs font-bold text-sky-600 uppercase mb-1">Total Members</p>
                  <p className="text-2xl font-bold text-slate-800">{members.length}</p>
                </div>
                <div className="bg-slate-50 p-4 rounded-xl">
                  <p className="text-xs font-bold text-slate-400 uppercase mb-1">New Applications</p>
                  <p className="text-2xl font-bold text-slate-800">12</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-bold mb-6 flex items-center text-slate-800">
                <UserPlus className="w-6 h-6 mr-3 text-sky-600" />
                Add New Researcher
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Full Name</label>
                  <input 
                    type="text" 
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
                    placeholder="e.g. Dr. Jane Smith"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Role</label>
                  <input 
                    type="text" 
                    value={newMember.role}
                    onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
                    placeholder="e.g. PhD Candidate"
                  />
                </div>
                <div className="col-span-2 space-y-1">
                  <label className="text-xs font-bold text-slate-400 uppercase">Email Address</label>
                  <input 
                    type="email" 
                    value={newMember.email}
                    onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-sky-500 outline-none"
                    placeholder="jane.smith@cas.cn"
                  />
                </div>
                <div className="col-span-2 pt-2">
                  <button 
                    onClick={handleAdd}
                    className="w-full py-3 bg-sky-600 text-white font-bold rounded-lg hover:bg-sky-700 transition-colors flex items-center justify-center"
                  >
                    <Save className="w-5 h-5 mr-2" />
                    Save Member
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Current Members</h3>
              </div>
              <div className="divide-y divide-slate-100">
                {members.map(member => (
                  <div key={member.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <img src={member.photoUrl} className="w-12 h-12 rounded-full object-cover ring-2 ring-slate-100" />
                      <div>
                        <h4 className="font-bold text-slate-800">{member.name}</h4>
                        <p className="text-sm text-slate-500">{member.role}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-lg"><Edit className="w-5 h-5" /></button>
                      <button 
                        onClick={() => onDeleteMember(member.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-12 rounded-3xl border border-slate-100 text-center">
          <FileText className="w-16 h-16 text-slate-200 mx-auto mb-6" />
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Page Content Editor</h2>
          <p className="text-slate-500 mb-8 max-w-md mx-auto">This module allows editing text and images directly on the pages. (UI Mockup)</p>
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            <button className="p-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:border-sky-300 hover:text-sky-600 transition-all">
              Edit Hero Heading
            </button>
            <button className="p-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:border-sky-300 hover:text-sky-600 transition-all">
              Update Research Text
            </button>
            <button className="p-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:border-sky-300 hover:text-sky-600 transition-all">
              Manage Gallery Items
            </button>
            <button className="p-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:border-sky-300 hover:text-sky-600 transition-all">
              Edit Honors List
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
