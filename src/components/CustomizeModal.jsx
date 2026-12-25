import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  X, Sparkles, Check, Share2, Copy, MessageCircle, 
  Heart, Gift, Image as ImageIcon, Scroll, User, ChevronDown, ChevronUp, Plus, Trash2 
} from 'lucide-react';
import { sound } from '../utils/audio';
import { RAKHI_DESIGNS, SWEET_OPTIONS } from '../data/rakhiData';
import { encodeStateToUrl } from '../utils/state';

export default function CustomizeModal({ isOpen, onClose, data, onUpdateData }) {
  const [formData, setFormData] = useState({ ...data });
  const [activeTab, setActiveTab] = useState('names');
  const [copiedLink, setCopiedLink] = useState(false);
  const [shareUrl, setShareUrl] = useState('');

  if (!isOpen) return null;

  const handleInputChange = (field, value) => {
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    onUpdateData(updated);
  };

  const handleVowTextChange = (id, newText) => {
    const updatedVows = formData.vows.map(v => v.id === id ? { ...v, text: newText } : v);
    const updated = { ...formData, vows: updatedVows };
    setFormData(updated);
    onUpdateData(updated);
  };

  const handleAddVow = () => {
    const newId = Date.now();
    const updatedVows = [...(formData.vows || []), { id: newId, text: "I promise to always have your back! 🌟", checked: true }];
    const updated = { ...formData, vows: updatedVows };
    setFormData(updated);
    onUpdateData(updated);
  };

  const handleDeleteVow = (id) => {
    const updatedVows = formData.vows.filter(v => v.id !== id);
    const updated = { ...formData, vows: updatedVows };
    setFormData(updated);
    onUpdateData(updated);
  };

  const handlePhotoChange = (idx, field, value) => {
    const updatedMemories = [...formData.memories];
    updatedMemories[idx] = { ...updatedMemories[idx], [field]: value };
    const updated = { ...formData, memories: updatedMemories };
    setFormData(updated);
    onUpdateData(updated);
  };

  const handleGenerateShare = () => {
    sound.playTempleBell();
    const url = encodeStateToUrl(formData);
    setShareUrl(url);

    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FF6B00', '#D62246', '#FFD700']
    });

    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 3000);
  };

  const handleWhatsAppShare = () => {
    const url = encodeStateToUrl(formData);
    const text = `Hey ${formData.receiverName}! 🪢✨ I created a special interactive Raksha Bandhan website just for you! Light the diya, tie your Rakhi, and open your Shagun envelope here: ${url}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const tabs = [
    { id: 'names', label: 'Names & Roles', icon: User },
    { id: 'rakhi', label: 'Rakhi & Sweets', icon: Gift },
    { id: 'letter', label: 'Letter & Shagun', icon: Heart },
    { id: 'memories', label: 'Photos', icon: ImageIcon },
    { id: 'vows', label: 'Sibling Vows', icon: Scroll },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-fade-in overflow-y-auto">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-2xl w-full border-2 border-amber-300 shadow-2xl overflow-hidden flex flex-col max-h-[90vh] my-auto">
        
        {/* Modal Top Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-lg">
              🪄
            </div>
            <div>
              <h3 className="font-cinzel font-bold text-base sm:text-lg">
                Edit & Make It Yours
              </h3>
              <p className="text-[11px] text-amber-100 font-medium">
                Personalize names, rituals, letter, and share private gift link
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playClickSound();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 p-2 bg-amber-50/80 border-b border-amber-200 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  sound.playClickSound();
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-sm'
                    : 'text-stone-600 hover:bg-amber-100/60'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Container */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-4">
          
          {/* TAB 1: Names & Roles */}
          {activeTab === 'names' && (
            <div className="space-y-4 animate-fade-in">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                    Your Name (Sender)
                  </label>
                  <input
                    type="text"
                    value={formData.senderName}
                    onChange={(e) => handleInputChange('senderName', e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 text-sm font-semibold outline-hidden"
                    placeholder="e.g. Riya"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                    Sibling's Name (Receiver)
                  </label>
                  <input
                    type="text"
                    value={formData.receiverName}
                    onChange={(e) => handleInputChange('receiverName', e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:border-rose-500 focus:ring-2 focus:ring-rose-200 text-sm font-semibold outline-hidden"
                    placeholder="e.g. Aarav"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1.5">
                  Sender Role
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleInputChange('senderRole', 'sister')}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      formData.senderRole === 'sister'
                        ? 'bg-rose-50 border-rose-500 text-rose-900 font-bold ring-2 ring-rose-200'
                        : 'bg-white border-stone-200 text-stone-600'
                    }`}
                  >
                    <span className="text-xl block mb-0.5">👧</span>
                    <span className="text-xs">Sister tying Rakhi</span>
                  </button>

                  <button
                    onClick={() => handleInputChange('senderRole', 'brother')}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      formData.senderRole === 'brother'
                        ? 'bg-amber-50 border-amber-500 text-amber-900 font-bold ring-2 ring-amber-200'
                        : 'bg-white border-stone-200 text-stone-600'
                    }`}
                  >
                    <span className="text-xl block mb-0.5">👦</span>
                    <span className="text-xs">Brother sending Gift</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Rakhi & Sweets */}
          {activeTab === 'rakhi' && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                  Featured Rakhi Design
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {RAKHI_DESIGNS.map(r => (
                    <button
                      key={r.id}
                      onClick={() => handleInputChange('selectedRakhi', r.id)}
                      className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                        formData.selectedRakhi === r.id
                          ? 'bg-amber-100 border-amber-500 ring-2 ring-amber-300 font-bold'
                          : 'bg-white border-stone-200'
                      }`}
                    >
                      <span className="text-2xl">{r.icon}</span>
                      <div>
                        <p className="text-xs text-stone-900">{r.name}</p>
                        <span className="text-[10px] text-amber-800 font-semibold">{r.badge}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-2">
                  Featured Festive Sweet
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {SWEET_OPTIONS.map(s => (
                    <button
                      key={s.id}
                      onClick={() => handleInputChange('selectedSweet', s.id)}
                      className={`p-2.5 rounded-xl border text-center transition-all ${
                        formData.selectedSweet === s.id
                          ? 'bg-rose-100 border-rose-500 ring-2 ring-rose-300 font-bold'
                          : 'bg-white border-stone-200'
                      }`}
                    >
                      <span className="text-2xl block mb-1">{s.emoji}</span>
                      <p className="text-xs text-stone-900">{s.name}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: Letter & Shagun */}
          {activeTab === 'letter' && (
            <div className="space-y-4 animate-fade-in">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                  Auspicious Shagun Cash Amount
                </label>
                <div className="flex gap-2 mb-2">
                  {['₹501', '₹1,001', '₹2,100', '₹5,001'].map(amt => (
                    <button
                      key={amt}
                      onClick={() => handleInputChange('shagunAmount', amt)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold border transition-all ${
                        formData.shagunAmount === amt
                          ? 'bg-rose-600 text-white border-rose-600'
                          : 'bg-white text-stone-700 border-stone-300'
                      }`}
                    >
                      {amt}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={formData.shagunAmount}
                  onChange={(e) => handleInputChange('shagunAmount', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm font-semibold outline-hidden"
                  placeholder="Or enter custom e.g. ₹10,001 or Infinite Hugs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                  Letter Title
                </label>
                <input
                  type="text"
                  value={formData.letterTitle}
                  onChange={(e) => handleInputChange('letterTitle', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm font-semibold outline-hidden"
                  placeholder="e.g. To my favourite sibling,"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase mb-1">
                  Heartfelt Message
                </label>
                <textarea
                  rows={4}
                  value={formData.letterBody}
                  onChange={(e) => handleInputChange('letterBody', e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-sm outline-hidden font-medium"
                  placeholder="Write your heartfelt message..."
                />
              </div>
            </div>
          )}

          {/* TAB 4: Photos */}
          {activeTab === 'memories' && (
            <div className="space-y-4 animate-fade-in">
              <p className="text-xs text-stone-600">
                Update the photo URLs and sweet memories displayed in your Polaroid scrapbook:
              </p>
              {formData.memories.map((mem, idx) => (
                <div key={idx} className="p-3 bg-white rounded-xl border border-amber-200 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-rose-700">Memory #{idx + 1}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={mem.caption}
                      onChange={(e) => handlePhotoChange(idx, 'caption', e.target.value)}
                      placeholder="Caption (e.g. Partners in Crime)"
                      className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-semibold"
                    />
                    <input
                      type="text"
                      value={mem.image}
                      onChange={(e) => handlePhotoChange(idx, 'image', e.target.value)}
                      placeholder="Image URL"
                      className="px-3 py-1.5 rounded-lg border border-stone-300 text-xs"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB 5: Vows */}
          {activeTab === 'vows' && (
            <div className="space-y-3 animate-fade-in">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold text-stone-700 uppercase">
                  Sibling Treaty Promises
                </p>
                <button
                  onClick={handleAddVow}
                  className="text-xs text-rose-700 font-bold hover:underline flex items-center gap-1"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Promise</span>
                </button>
              </div>

              {formData.vows.map((vow) => (
                <div key={vow.id} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={vow.text}
                    onChange={(e) => handleVowTextChange(vow.id, e.target.value)}
                    className="flex-1 px-3 py-1.5 rounded-lg border border-stone-300 text-xs font-medium"
                  />
                  <button
                    onClick={() => handleDeleteVow(vow.id)}
                    className="text-stone-400 hover:text-red-500 p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Modal Bottom Actions */}
        <div className="p-4 sm:p-5 bg-amber-50 border-t border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          
          <button
            onClick={handleWhatsAppShare}
            className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Send via WhatsApp</span>
          </button>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={handleGenerateShare}
              className="flex-1 sm:flex-initial px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 text-white font-bold text-xs sm:text-sm shadow-md hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-2"
            >
              {copiedLink ? (
                <>
                  <Check className="w-4 h-4 text-amber-200" />
                  <span>Copied Private Link!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Gift Link</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
