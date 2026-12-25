import React, { useState, useEffect } from 'react';
import { 
  X, 
  AlertTriangle, 
  MapPin, 
  Zap, 
  Droplet, 
  Flame, 
  Key,
  Radio
} from 'lucide-react';

export default function EmergencySOSModal({ isOpen, onClose, onEmergencyDispatched }) {
  if (!isOpen) return null;

  const [emergencyType, setEmergencyType] = useState('electrical');
  const [description, setDescription] = useState('');
  const [address, setAddress] = useState('Flat 402, Sai Balaji Enclave, MVP Colony, Visakhapatnam, AP');
  const [stage, setStage] = useState('form');
  const [assignedProvider, setAssignedProvider] = useState(null);

  const EMERGENCY_TYPES = [
    { id: 'electrical', label: 'Electrical Spark / Power Outage', icon: Zap, category: 'Electrician' },
    { id: 'plumbing', label: 'Pipe Burst / Heavy Water Leak', icon: Droplet, category: 'Plumber' },
    { id: 'gas', label: 'Gas Smell / Stove Valve Leak', icon: Flame, category: 'Plumber' },
    { id: 'lock', label: 'Door Lock Jammed / Locked Out', icon: Key, category: 'Carpenter' },
  ];

  useEffect(() => {
    if (stage === 'dispatching') {
      const assignTimer = setTimeout(() => {
        const selected = EMERGENCY_TYPES.find(t => t.id === emergencyType);
        const assigned = {
          name: selected.category === 'Electrician' ? 'Rajesh Kumar' : 'Siva Prasad',
          tradeTitle: selected.category === 'Electrician' ? 'Licensed Senior Electrician' : 'Master Plumbing Specialist',
          category: selected.category,
          phone: "+91 94401 22334",
          etaMinutes: 18,
          avatarUrl: selected.category === 'Electrician'
            ? "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80"
            : "https://images.unsplash.com/photo-1540569014015-19a7be504e3a?w=500&auto=format&fit=crop&q=80"
        };
        setAssignedProvider(assigned);
        setStage('assigned');
        if (onEmergencyDispatched) onEmergencyDispatched(assigned);
      }, 2000);

      return () => clearTimeout(assignTimer);
    }
  }, [stage, emergencyType]);

  const handleStartDispatch = (e) => {
    e.preventDefault();
    setStage('dispatching');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white dark:bg-neutral-950 rounded-3xl shadow-2xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white overflow-hidden flex flex-col">
        <div className="px-6 py-4 bg-[#EAF5F2] dark:bg-[#12362C] border-b border-[#D5EFE7] dark:border-[#1E4D3E] text-neutral-900 dark:text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#0E5042] text-white flex items-center justify-center font-bold">
              <AlertTriangle className="w-4 h-4 text-[#F6C644]" />
            </div>
            <div>
              <h3 className="text-sm font-bold tracking-tight text-[#0C2B24] dark:text-white">
                30-Minute Priority Emergency Dispatch
              </h3>
              <p className="text-xs text-[#526B63] dark:text-[#9DB9B0]">
                Direct dispatch to verified technicians within 5 km
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-neutral-400 hover:text-black dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {stage === 'form' && (
            <form onSubmit={handleStartDispatch} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-2 uppercase tracking-wider">
                  Select Emergency Issue
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {EMERGENCY_TYPES.map(type => {
                    const Icon = type.icon;
                    const isSelected = emergencyType === type.id;
                    return (
                      <div
                        key={type.id}
                        onClick={() => setEmergencyType(type.id)}
                        className={`p-3.5 rounded-2xl border cursor-pointer flex items-center gap-3 transition-all ${
                          isSelected
                            ? 'border-[#0E5042] bg-[#EAF5F2] text-[#0C3E34] ring-1 ring-[#0E5042] dark:bg-[#153D32] dark:text-white dark:border-[#8DE0CA]'
                            : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-700 dark:text-neutral-400'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          isSelected 
                            ? 'bg-[#0E5042] text-white' 
                            : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-300'
                        }`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate text-[#0C2B24] dark:text-white">{type.label}</p>
                          <p className="text-[10px] text-[#526B63]">{type.category}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1 uppercase tracking-wider">
                  Emergency Address
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-neutral-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E5042]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1 uppercase tracking-wider">
                  Urgency Notes (Optional)
                </label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g. Master switch smoking, sparks flying in bathroom"
                  className="w-full px-3 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E5042]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#0E5042] hover:bg-[#0A3C31] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>Dispatch Closest Verified Technician</span>
                </button>
                <p className="text-[11px] text-center text-[#526B63] mt-2.5">
                  Emergency visits incur standard service rate + ₹150 priority dispatch. Pay upon arrival.
                </p>
              </div>
            </form>
          )}

          {stage === 'dispatching' && (
            <div className="py-8 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#0E5042] text-white flex items-center justify-center shadow-lg">
                <Radio className="w-7 h-7 animate-pulse" />
              </div>
              <div>
                <h4 className="text-base font-bold text-[#0C2B24] dark:text-white">
                  Broadcasting Urgent Request
                </h4>
                <p className="text-xs text-[#526B63] dark:text-[#9DB9B0] mt-1 max-w-sm mx-auto">
                  Alerting nearest active verified technicians within 5 km of Visakhapatnam.
                </p>
              </div>
            </div>
          )}

          {stage === 'assigned' && assignedProvider && (
            <div className="space-y-4 text-center">
              <div className="w-16 h-16 rounded-2xl overflow-hidden mx-auto border-2 border-[#0E5042] shadow-md">
                <img
                  src={assignedProvider.avatarUrl}
                  alt={assignedProvider.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="text-base font-bold text-[#0C2B24] dark:text-white">
                  Technician Dispatched!
                </h4>
                <p className="text-xs text-[#0E5042] font-bold mt-0.5">
                  {assignedProvider.name} is on the way (ETA {assignedProvider.etaMinutes} mins)
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-full py-3 rounded-full bg-[#0E5042] hover:bg-[#0A3C31] text-white font-bold text-xs transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
