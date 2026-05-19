
import React, { useState } from 'react';
import { getBunRecommendation } from '../services/geminiService';
import { RecommendationResponse } from '../types';

const AIRecommender: React.FC = () => {
  const [mood, setMood] = useState('');
  const [time, setTime] = useState('Pagi');
  const [recommendation, setRecommendation] = useState<RecommendationResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const handleRecommend = async () => {
    if (!mood) return;
    setLoading(true);
    try {
      const res = await getBunRecommendation(mood, time);
      setRecommendation(res);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="recommender" className="py-24 bg-coffee text-white overflow-hidden relative">
      {/* Aesthetic deco circles */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-cream/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cream/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-lg p-8 md:p-12 rounded-3xl border border-white/20">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Pilih Roti Sesuai Mood-mu</h2>
            <p className="text-cream/80">Biarkan AI Baker kami memberikan saran terbaik untuk harimu.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">Bagaimana perasaanmu saat ini?</label>
                <input 
                  type="text" 
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  placeholder="Contoh: Sedang butuh semangat, lelah, atau ceria..."
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/20 text-white placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-cream/50 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Waktu saat ini?</label>
                <div className="flex space-x-3">
                  {['Pagi', 'Siang', 'Sore', 'Malam'].map((t) => (
                    <button
                      key={t}
                      onClick={() => setTime(t)}
                      className={`flex-1 py-2 rounded-lg text-sm transition-all ${time === t ? 'bg-cream text-coffee font-bold' : 'bg-white/10 hover:bg-white/20'}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={handleRecommend}
                disabled={loading || !mood}
                className="w-full py-4 bg-cream text-coffee font-bold rounded-xl hover:bg-white transition-all transform active:scale-95 disabled:opacity-50 flex justify-center items-center space-x-2"
              >
                {loading ? (
                  <div className="animate-spin h-5 w-5 border-2 border-coffee border-t-transparent rounded-full"></div>
                ) : (
                  <>
                    <span>Tanya Rekomendasi</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                  </>
                )}
              </button>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[300px] flex flex-col justify-center text-center">
              {recommendation ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="text-cream text-sm uppercase tracking-widest font-bold mb-2">Rekomendasi Terpilih</div>
                  <h3 className="text-3xl font-serif font-bold mb-4 text-white italic">{recommendation.recommendation}</h3>
                  <p className="text-cream/90 mb-6 italic">"{recommendation.reason}"</p>
                  <div className="bg-white/10 p-4 rounded-xl inline-block border border-white/20">
                    <p className="text-sm">Pasangan Terbaik:</p>
                    <p className="font-bold text-cream">{recommendation.pairing}</p>
                  </div>
                </div>
              ) : (
                <div className="text-white/40 space-y-4">
                  <svg className="w-16 h-16 mx-auto opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                  <p>Masukkan perasaanmu untuk melihat keajaiban.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIRecommender;
