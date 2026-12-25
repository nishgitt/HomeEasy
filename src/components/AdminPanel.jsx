import React, { useState } from 'react';
import { 
  UserCheck, 
  CheckCircle2, 
  Clock, 
  Activity, 
  TrendingUp, 
  Lock
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AdminPanel({ 
  adminData, 
  onAdjudicate 
}) {
  const [activeTab, setActiveTab] = useState('kyc'); // 'kyc' | 'audit' | 'metrics'
  const { stats = {}, applications = [], logs = [] } = adminData;

  const handleApprove = (id) => {
    onAdjudicate(id, 'APPROVE', 'Government ID and biometric parity verified by operations officer.');
    confetti({ particleCount: 30, spread: 40 });
  };

  const handleReject = (id) => {
    onAdjudicate(id, 'REJECT', 'Uploaded identity document is illegible or failed background check.');
  };

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-fadeIn bg-[#FAFAFA] dark:bg-black text-neutral-900 dark:text-white transition-colors">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-neutral-200 dark:border-neutral-900">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-300 text-xs font-semibold mb-2 border border-neutral-200 dark:border-neutral-800">
            <Lock className="w-3.5 h-3.5 text-black dark:text-white" />
            <span>Operations & Safety Console</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-neutral-950 dark:text-white tracking-tight">
            Partner KYC & Safety Management
          </h2>
          <p className="text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 mt-0.5">
            Inspect applicant live biometric captures, verify government ID documents, and review safety logs.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center p-1 rounded-xl bg-neutral-100 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('kyc')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'kyc'
                ? 'bg-black text-white dark:bg-white dark:text-black font-bold shadow-sm'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span>KYC Queue</span>
            {applications.length > 0 && (
              <span className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white" />
            )}
          </button>

          <button
            onClick={() => setActiveTab('audit')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'audit'
                ? 'bg-black text-white dark:bg-white dark:text-black font-bold shadow-sm'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Audit Trail</span>
          </button>

          <button
            onClick={() => setActiveTab('metrics')}
            className={`px-3.5 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 ${
              activeTab === 'metrics'
                ? 'bg-black text-white dark:bg-white dark:text-black font-bold shadow-sm'
                : 'text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Operations Metrics</span>
          </button>
        </div>
      </div>

      {/* KPI Stats Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Active Bookings</span>
          <p className="text-xl font-bold text-neutral-950 dark:text-white mt-1">
            {stats.activeBookings || 2}
          </p>
          <span className="text-[10px] text-neutral-400">Scheduled for today</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Verified Partners</span>
          <p className="text-xl font-bold text-neutral-950 dark:text-white mt-1">
            {stats.verifiedPartners || 6}
          </p>
          <span className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium">100% Background Cleared</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Pending KYC</span>
          <p className="text-xl font-bold text-neutral-950 dark:text-white mt-1">
            {applications.length}
          </p>
          <span className="text-[10px] text-neutral-400">Awaiting officer review</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Emergency Dispatch</span>
          <p className="text-xl font-bold text-neutral-950 dark:text-white mt-1">
            ~18 mins
          </p>
          <span className="text-[10px] text-neutral-500 dark:text-neutral-400 font-medium">City Average</span>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <span className="text-[10px] text-neutral-500 font-semibold uppercase tracking-wider">Platform GMV</span>
          <p className="text-xl font-bold text-neutral-950 dark:text-white mt-1">
            {stats.totalGmv || '₹4,12,500'}
          </p>
          <span className="text-[10px] text-neutral-400">30-day processed</span>
        </div>
      </div>

      {/* TAB 1: KYC Queue */}
      {activeTab === 'kyc' && (
        <div className="bg-white dark:bg-neutral-950 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-900">
            <div>
              <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                Pending Partner KYC Applications ({applications.length})
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Inspect applicant live facial capture alongside uploaded government photo ID.
              </p>
            </div>
          </div>

          {applications.length === 0 ? (
            <div className="py-12 text-center text-neutral-400 text-xs">
              <CheckCircle2 className="w-8 h-8 text-black dark:text-white mx-auto mb-2" />
              <p className="font-bold text-neutral-800 dark:text-neutral-200">All partner applications adjudicated</p>
              <p className="text-neutral-400">No pending files in the review queue.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {applications.map(app => (
                <div
                  key={app.id}
                  className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-neutral-200 dark:bg-neutral-800 text-neutral-900 dark:text-white border border-neutral-300 dark:border-neutral-700">
                        {app.status}
                      </span>
                      <span className="text-[11px] text-neutral-500">{app.submittedAt}</span>
                    </div>

                    {/* Side-by-Side Comparison */}
                    <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-white dark:bg-black border border-neutral-200 dark:border-neutral-800">
                      <div className="text-center">
                        <span className="text-[10px] font-bold uppercase text-neutral-500 block mb-1.5">
                          Live Facial Capture
                        </span>
                        <img
                          src={app.avatarUrl}
                          alt="Live capture"
                          className="w-full h-28 rounded-lg object-cover border border-neutral-200 dark:border-neutral-800"
                        />
                      </div>

                      <div className="text-center">
                        <span className="text-[10px] font-bold uppercase text-neutral-500 block mb-1.5">
                          {app.idType}
                        </span>
                        <img
                          src={app.idDocumentUrl || app.avatarUrl}
                          alt="ID photo"
                          className="w-full h-28 rounded-lg object-cover border border-neutral-200 dark:border-neutral-800"
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-sm text-neutral-950 dark:text-white">
                          {app.name} ({app.category})
                        </h4>
                        <span className="text-xs font-semibold text-neutral-900 dark:text-white">
                          Match: {((app.matchScore || 0.85) * 100).toFixed(0)}%
                        </span>
                      </div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 font-mono mt-0.5">
                        {app.idType}: {app.idNumber} • {app.locality}, Andhra Pradesh
                      </p>
                    </div>

                    {app.reviewReason && (
                      <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-[11px] text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800">
                        <strong>Review Note:</strong> {app.reviewReason}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-neutral-200 dark:border-neutral-800">
                    <button
                      onClick={() => handleReject(app.id)}
                      className="flex-1 py-2 rounded-xl border border-neutral-300 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 text-xs font-semibold transition-colors"
                    >
                      Reject Application
                    </button>
                    <button
                      onClick={() => handleApprove(app.id)}
                      className="flex-1 py-2 rounded-xl bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black text-xs font-bold transition-colors shadow-sm"
                    >
                      Approve & Issue Trust Badge
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Audit Logs */}
      {activeTab === 'audit' && (
        <div className="bg-white dark:bg-neutral-950 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-900">
            <div>
              <h3 className="text-base font-bold text-neutral-950 dark:text-white">
                Partner Identity Verification Audit Trail
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Immutable operational log of partner verification events and security checks.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-400 uppercase font-bold text-[10px]">
                <tr>
                  <th className="p-3">ID</th>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Partner Name</th>
                  <th className="p-3">Category</th>
                  <th className="p-3">Document</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Audit Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-900">
                {logs.map(log => (
                  <tr key={log.id} className="hover:bg-neutral-50 dark:hover:bg-neutral-900/60 transition-colors">
                    <td className="p-3 font-mono font-bold text-neutral-700 dark:text-neutral-400">{log.id}</td>
                    <td className="p-3 text-neutral-500">{log.timestamp}</td>
                    <td className="p-3 font-semibold text-neutral-900 dark:text-white">{log.partnerName}</td>
                    <td className="p-3 text-neutral-500">{log.category}</td>
                    <td className="p-3 font-mono text-neutral-500">{log.idType} ({log.maskedId})</td>
                    <td className="p-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800">
                        {log.status}
                      </span>
                    </td>
                    <td className="p-3 text-neutral-600 dark:text-neutral-300 max-w-sm truncate">{log.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: Metrics */}
      {activeTab === 'metrics' && (
        <div className="bg-white dark:bg-neutral-950 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
          <h3 className="text-base font-bold text-neutral-950 dark:text-white">
            Operational Quality & Fraud Prevention
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-2">
              <span className="font-semibold text-neutral-700 dark:text-neutral-400">Duplicate ID Prevention Rate</span>
              <p className="text-2xl font-bold text-neutral-950 dark:text-white">99.2%</p>
              <p className="text-neutral-500">SHA-256 government document deduplication eliminates unauthorized multi-account attempts.</p>
            </div>
            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-2">
              <span className="font-semibold text-neutral-700 dark:text-neutral-400">Customer Satisfaction Index</span>
              <p className="text-2xl font-bold text-neutral-950 dark:text-white">4.86 / 5.0</p>
              <p className="text-neutral-500">Aggregated post-service verified reviews across all Andhra Pradesh service transactions.</p>
            </div>
            <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-800 space-y-2">
              <span className="font-semibold text-neutral-700 dark:text-neutral-400">Emergency 30-Min SLA</span>
              <p className="text-2xl font-bold text-neutral-950 dark:text-white">96.4% Met</p>
              <p className="text-neutral-500">High-priority geospatial dispatch assigns nearest verified technician within 90 seconds.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
