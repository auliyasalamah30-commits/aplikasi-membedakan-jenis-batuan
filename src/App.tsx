import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mountain, 
  Layers, 
  Waves, 
  Search, 
  Info, 
  Camera, 
  Upload, 
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  Loader2,
  X
} from 'lucide-react';
import { identifyRock, IdentificationResult } from './services/geminiService';

const ROCK_TYPES_INFO = [
  {
    id: 'beku',
    name: 'Batuan Beku',
    desc: 'Terbentuk dari pembekuan magma atau lava.',
    icon: <Mountain className="w-6 h-6" />,
    color: 'bg-orange-500',
    details: 'Batuan beku terbentuk saat batuan cair (magma atau lava) mendingin dan memadat. Contohnya termasuk granit, basal, dan obsidian.'
  },
  {
    id: 'sedimen',
    name: 'Batuan Sedimen',
    desc: 'Terbentuk dari akumulasi material di permukaan bumi.',
    icon: <Layers className="w-6 h-6" />,
    color: 'bg-emerald-500',
    details: 'Batuan sedimen terbentuk dari endapan mineral atau partikel batuan yang terakumulasi selama ribuan tahun. Contohnya batu pasir, batu kapur, dan serpih.'
  },
  {
    id: 'metamorf',
    name: 'Batuan Metamorf',
    desc: 'Batuan yang berubah karena panas dan tekanan tinggi.',
    icon: <Waves className="w-6 h-6" />,
    color: 'bg-blue-500',
    details: 'Batuan metamorf berasal dari batuan lain yang berubah bentuk karena suhu atau tekanan ekstrem tanpa meleleh sepenuhnya. Contohnya marmer, kuarsit, dan sabak.'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'edu' | 'scan'>('edu');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdentificationResult | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setLoading(true);
    
    // Preview
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);

    try {
      const base64Data = await new Promise<string>((resolve) => {
        const r = new FileReader();
        r.onloadend = () => resolve((r.result as string).split(',')[1]);
        r.readAsDataURL(file);
      });

      const res = await identifyRock({
        mimeType: file.type,
        data: base64Data
      });
      setResult(res);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-900 flex flex-col">
      {/* Header Section */}
      <header className="max-w-6xl w-full mx-auto px-8 pt-12 pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-1">
          <p className="text-[10px] tracking-[0.3em] uppercase text-gray-400 font-bold">Encyclopedia Geologica</p>
          <h1 className="text-4xl md:text-5xl font-light tracking-tight text-gray-900 leading-tight">Identifikasi Batuan</h1>
        </div>
        <div className="flex flex-col items-end gap-4">
          <nav className="flex items-center space-x-1 border border-gray-200 p-1 bg-white">
            <button 
              onClick={() => setActiveTab('edu')}
              className={`px-6 py-2 text-[10px] uppercase tracking-widest font-bold transition-all ${activeTab === 'edu' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-400 hover:text-gray-900'}`}
            >
              EDUKASI
            </button>
            <button 
              onClick={() => setActiveTab('scan')}
              className={`px-6 py-2 text-[10px] uppercase tracking-widest font-bold transition-all ${activeTab === 'scan' ? 'bg-gray-900 text-white shadow-md' : 'text-gray-400 hover:text-gray-900'}`}
            >
              SCAN AI
            </button>
          </nav>
          <div className="hidden md:flex items-center space-x-4">
            <div className="h-[1px] w-16 bg-gray-300"></div>
            <span className="text-[10px] italic text-gray-400 uppercase tracking-widest">Discovery Tool v.1.04</span>
          </div>
        </div>
      </header>

      <main className="max-w-6xl w-full mx-auto px-8 pb-12 flex-grow">
        <AnimatePresence mode="wait">
          {activeTab === 'edu' ? (
            <motion.section 
              key="edu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-12"
            >
              <div className="grid md:grid-cols-3 gap-8">
                {ROCK_TYPES_INFO.map((type, idx) => (
                  <motion.div 
                    key={type.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white border border-gray-200 p-8 flex flex-col group h-full"
                  >
                    <div className="flex justify-between items-start mb-12">
                      <span className="text-[10px] bg-gray-900 text-white px-2 py-1 uppercase tracking-[0.2em] font-bold">Type 0{idx + 1}</span>
                      <div className="w-12 h-[1px] bg-gray-200 mt-2 group-hover:w-20 transition-all duration-500"></div>
                    </div>
                    
                    <h2 className="text-3xl font-normal text-gray-900 mb-6">{type.name}</h2>
                    <p className="text-sm text-gray-500 leading-relaxed mb-8 flex-grow">
                      {type.details}
                    </p>

                    <div className="space-y-6 mb-10">
                      <div className="h-[1px] bg-gray-100"></div>
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">Karakteristik</p>
                        <p className="text-xs font-medium italic text-gray-600">
                          {type.id === 'beku' ? 'Masif, keras, kristalin' : type.id === 'sedimen' ? 'Berlapis, mengandung fosil' : 'Foliasi, rekristalisasi'}
                        </p>
                      </div>
                    </div>

                    <button className="mt-auto w-full border border-gray-200 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-gray-50 transition-colors">
                      Eksplorasi Data
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          ) : (
            <motion.section 
              key="scan"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="max-w-3xl mx-auto space-y-8"
            >
              <div className="bg-white border border-gray-200 p-8 md:p-12">
                {!preview ? (
                  <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-gray-100">
                    <div className="w-16 h-16 border border-gray-200 flex items-center justify-center mb-6 text-gray-300">
                      <Camera size={24} />
                    </div>
                    <h3 className="text-xl font-normal mb-2">Capture Matrix</h3>
                    <p className="text-xs text-gray-400 uppercase tracking-widest mb-8 leading-relaxed">
                      Unggah berkas citra untuk identifikasi molekuler & klasifikasi geometris AI.
                    </p>
                    <label className="border border-gray-900 px-10 py-3 text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-gray-900 hover:text-white transition-all">
                       Mulai Analisis
                       <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                    </label>
                  </div>
                ) : (
                  <div className="space-y-8">
                    <div className="relative border border-gray-100 p-2 bg-gray-50 aspect-video flex items-center justify-center overflow-hidden">
                      <img src={preview} alt="Preview" className="max-h-full object-contain grayscale-[0.2]" />
                      {!loading && (
                        <button 
                          onClick={() => {setPreview(null); setResult(null);}}
                          className="absolute top-4 right-4 bg-white border border-gray-200 text-gray-400 p-2 hover:text-gray-900 transition-colors"
                        >
                          <X size={16} />
                        </button>
                      )}
                    </div>
                    
                    {loading && (
                      <div className="flex flex-col items-center justify-center py-12">
                        <div className="w-12 h-12 border-t-2 border-gray-900 rounded-full animate-spin mb-6"></div>
                        <p className="text-[10px] uppercase tracking-[0.3em] font-bold">Scanning Mineral Integrity...</p>
                      </div>
                    )}

                    {error && (
                      <div className="p-6 border border-gray-200 text-red-500 text-[10px] uppercase tracking-widest bg-gray-50 flex items-center gap-4">
                        <Info size={16} />
                        <span>System Error: {error}</span>
                      </div>
                    )}

                    {result && !loading && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="space-y-8"
                      >
                        <div className="flex justify-between items-end border-b border-gray-100 pb-6">
                          <div>
                            <span className="inline-block text-[10px] bg-gray-900 text-white px-2 py-1 uppercase tracking-widest font-bold mb-3">
                              {result.rockType}
                            </span>
                            <h4 className="text-4xl font-light tracking-tight">{result.name}</h4>
                          </div>
                          <div className="text-[10px] text-gray-400 font-bold tracking-widest uppercase">Result verified</div>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-8 text-sm">
                          <div className="space-y-6">
                            <div>
                              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">Abstraksi Fakta</p>
                              <p className="text-gray-600 leading-relaxed italic pr-4 border-l-2 border-gray-100 pl-4">{result.description}</p>
                            </div>
                            <div>
                              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-2">Etimologi Pembentukan</p>
                              <p className="text-gray-600 leading-relaxed">{result.formation}</p>
                            </div>
                          </div>
                          <div className="space-y-6">
                            <div>
                              <p className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-3">Matriks Karakteristik</p>
                              <div className="flex flex-wrap gap-2">
                                {result.characteristics.map((c, i) => (
                                  <span key={i} className="px-3 py-1 border border-gray-200 text-[10px] uppercase tracking-widest font-bold text-gray-500">
                                    {c}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <button 
                              onClick={() => {setPreview(null); setResult(null);}}
                              className="w-full py-4 border border-gray-900 text-[10px] uppercase tracking-widest font-bold hover:bg-gray-900 hover:text-white transition-all"
                            >
                              Reset Matrix Analisis
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </div>
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom Interface */}
      <footer className="max-w-6xl w-full mx-auto px-8 py-12 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-gray-400 font-bold">
        <div className="flex flex-wrap justify-center md:justify-start gap-8 md:gap-12">
          <span>Mohs Level: Variable</span>
          <span>Mineralogy Index: 4,000+</span>
          <span>Archive Status: Live</span>
        </div>
        <div className="flex space-x-6 items-center">
          <span className="text-gray-900">Geological Registry</span>
          <div className="w-24 md:w-48 h-[1px] bg-gray-900"></div>
        </div>
      </footer>
    </div>
  );
}
