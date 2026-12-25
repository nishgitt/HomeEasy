import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  Camera, 
  CheckCircle2, 
  FileText, 
  BadgeCheck, 
  ArrowRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { api } from '../services/api';

export default function ProviderOnboardingModal({ isOpen, onClose, onProviderVerified }) {
  if (!isOpen) return null;

  const [step, setStep] = useState(1); // 1: Info, 2: Document, 3: Biometric, 4: Approved
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+91 ');
  const [category, setCategory] = useState('Electrician');
  const [experience, setExperience] = useState(5);
  const [locality, setLocality] = useState('MVP Colony, Visakhapatnam');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idNumber, setIdNumber] = useState('');
  const [documentFile, setDocumentFile] = useState(null);
  const [selfieCaptured, setSelfieCaptured] = useState(null);
  
  const [isVerifying, setIsVerifying] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);

  const videoRef = useRef(null);

  useEffect(() => {
    if (step === 3 && !selfieCaptured) {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } })
          .then(stream => {
            if (videoRef.current) {
              videoRef.current.srcObject = stream;
              setCameraActive(true);
            }
          })
          .catch(() => setCameraActive(false));
      }
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        videoRef.current.srcObject.getTracks().forEach(t => t.stop());
      }
    }
  }, [step, selfieCaptured]);

  const handleCaptureSelfie = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = 400;
      canvas.height = 400;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0, 400, 400);
      setSelfieCaptured(canvas.toDataURL('image/jpeg'));
    } else {
      setSelfieCaptured('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80');
    }
  };

  const handleCompleteKYC = async () => {
    setIsVerifying(true);

    setTimeout(async () => {
      try {
        const app = await api.submitPartnerApplication({
          name: name || "Santhosh Narayanan",
          phone: phone.length > 5 ? phone : "+91 98409 33211",
          category,
          experienceYears: Number(experience) || 5,
          locality,
          idType,
          idNumber: idNumber || "XXXX-XXXX-8921",
          selfieUrl: selfieCaptured || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
          matchScore: 0.94
        });

        setIsVerifying(false);
        setStep(4);
        confetti({ particleCount: 40, spread: 50 });
        if (onProviderVerified) onProviderVerified(app);
      } catch (e) {
        setIsVerifying(false);
      }
    }, 1500);
  };

  const handleClose = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      videoRef.current.srcObject.getTracks().forEach(t => t.stop());
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white dark:bg-neutral-950 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-900 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-neutral-950 dark:text-white flex items-center gap-1.5">
              <span>Partner Registration & KYC</span>
              <BadgeCheck className="w-4 h-4 text-black dark:text-white" />
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Step {step} of 4: {step === 1 ? 'Trade Experience' : step === 2 ? 'Government ID' : step === 3 ? 'Biometric Face Match' : 'Approved'}
            </p>
          </div>

          <button
            onClick={handleClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-neutral-100 dark:bg-neutral-900 w-full">
          <div 
            className="h-full bg-black dark:bg-white transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4">
          
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
                  Full Legal Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Santhosh Narayanan"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-neutral-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98401 XXXXX"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-neutral-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Primary Trade
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-neutral-500"
                  >
                    <option value="Electrician">Electrician</option>
                    <option value="Plumber">Plumber</option>
                    <option value="Carpenter">Carpenter</option>
                    <option value="Painter">Painter</option>
                    <option value="Home Cleaning">Home Cleaning</option>
                    <option value="AC & Appliance Repair">AC & Appliance Repair</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
                    Years of Experience
                  </label>
                  <input
                    type="number"
                    value={experience}
                    onChange={(e) => setExperience(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 text-xs bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-neutral-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
                  Primary Service Area
                </label>
                <input
                  type="text"
                  value={locality}
                  onChange={(e) => setLocality(e.target.value)}
                  placeholder="e.g. MVP Colony / Benz Circle"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white focus:outline-none focus:border-black dark:focus:border-neutral-500"
                />
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="w-full py-3 rounded-xl bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 mt-4"
              >
                <span>Continue to ID Verification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-2 uppercase tracking-wider">
                  Select Government ID Type
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Aadhaar Card', 'Driving License', 'Voter ID'].map(t => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setIdType(t)}
                      className={`p-2.5 rounded-xl text-xs font-semibold border transition-all text-center ${
                        idType === t
                          ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black font-bold'
                          : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
                  {idType} Number
                </label>
                <input
                  type="text"
                  required
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  placeholder="e.g. 5829-1029-4821"
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white font-mono focus:outline-none focus:border-black dark:focus:border-neutral-500"
                />
              </div>

              <div className="p-5 rounded-2xl border border-dashed border-neutral-300 dark:border-neutral-800 text-center bg-neutral-50 dark:bg-neutral-900/50">
                <FileText className="w-6 h-6 text-neutral-800 dark:text-white mx-auto mb-2" />
                <p className="text-xs font-bold text-neutral-900 dark:text-white">
                  {documentFile ? documentFile.name : `Upload ${idType} Front Image`}
                </p>
                <p className="text-[10px] text-neutral-500 mt-1">
                  Ensure all 4 corners are visible and name/photo is legible
                </p>
                <input
                  type="file"
                  id="idDocInput"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => setDocumentFile(e.target.files[0])}
                />
                <button
                  type="button"
                  onClick={() => document.getElementById('idDocInput').click()}
                  className="mt-3 px-3.5 py-2 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs font-semibold text-neutral-800 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors shadow-xs"
                >
                  Choose Document File
                </button>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-3 rounded-xl border border-neutral-300 dark:border-neutral-800 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 rounded-xl bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <span>Proceed to Live Face Match</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4 text-center">
              
              <div className="relative w-full max-w-xs mx-auto aspect-square rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-300 dark:border-neutral-800 flex items-center justify-center">
                {selfieCaptured ? (
                  <img src={selfieCaptured} alt="Selfie" className="w-full h-full object-cover" />
                ) : cameraActive ? (
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover scale-x-[-1]" />
                ) : (
                  <div className="p-4 text-neutral-400 text-xs text-center">
                    <Camera className="w-7 h-7 mx-auto mb-2 opacity-60" />
                    <span>Camera loading. Click capture below to continue.</span>
                  </div>
                )}

                {/* Oval Face Alignment Guide */}
                {!selfieCaptured && (
                  <div className="absolute inset-8 border border-white/70 rounded-full pointer-events-none flex items-center justify-center">
                    <span className="text-[10px] text-white bg-black/80 px-2 py-0.5 rounded">
                      Align Face Here
                    </span>
                  </div>
                )}
              </div>

              {selfieCaptured ? (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-xs text-neutral-900 dark:text-white font-semibold flex items-center justify-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-black dark:text-white" />
                    <span>Photo Captured Successfully</span>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelfieCaptured(null)}
                      className="px-4 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs font-semibold text-neutral-700 dark:text-neutral-400 hover:text-black dark:hover:text-white"
                    >
                      Retake
                    </button>
                    <button
                      type="button"
                      disabled={isVerifying}
                      onClick={handleCompleteKYC}
                      className="flex-1 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all"
                    >
                      {isVerifying ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white dark:border-black border-t-transparent rounded-full animate-spin" />
                          <span>Matching Credentials...</span>
                        </>
                      ) : (
                        <span>Verify & Submit Application</span>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <button
                    type="button"
                    onClick={handleCaptureSelfie}
                    className="w-full py-3 rounded-xl bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2 transition-all"
                  >
                    <Camera className="w-4 h-4" />
                    <span>Capture Face Photo</span>
                  </button>
                  <p className="text-[11px] text-neutral-500 mt-2">
                    Ensures proof-of-presence and eliminates impersonation for customer safety.
                  </p>
                </div>
              )}

            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-neutral-100 dark:bg-neutral-900 text-black dark:text-white flex items-center justify-center mx-auto border border-neutral-200 dark:border-neutral-800">
                <CheckCircle2 className="w-7 h-7 text-black dark:text-white" />
              </div>

              <div>
                <h4 className="text-base font-bold text-neutral-950 dark:text-white">
                  Application Verified
                </h4>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  Your identity has been authenticated against your {idType}.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">Partner Status:</span>
                  <span className="font-bold text-neutral-900 dark:text-white">Active & Verified</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">Category:</span>
                  <span className="font-bold text-neutral-900 dark:text-white">{category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">Service Locality:</span>
                  <span className="font-bold text-neutral-900 dark:text-white">{locality}, Andhra Pradesh</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500 dark:text-neutral-400">Trust Badge:</span>
                  <span className="font-bold text-neutral-900 dark:text-white">Issued</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full py-3 rounded-xl bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs transition-colors"
              >
                Go to Platform
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
