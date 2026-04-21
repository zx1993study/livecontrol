
import React from 'react';
import Talk from './features/Talk';
import Warmup from './features/Warmup';
import Price from './features/Price';
import Extend from './features/Extend';
import Others from './features/Others';

interface FeaturesGuideProps {
  activeSub: 'talk' | 'price' | 'warmup' | 'extend' | 'others';
}

const FeaturesGuide: React.FC<FeaturesGuideProps> = ({ activeSub }) => {
  return (
    <div key={activeSub} className="animate-in fade-in slide-in-from-right-4 duration-500">
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-3 text-slate-900 border-b border-slate-100 pb-6">
        <span className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-lg text-emerald-600">
          <i className="fa-solid fa-book-open"></i>
        </span>
        功能手册
      </h2>

      <div className="space-y-12">
        {activeSub === 'talk' && <Talk />}
        {activeSub === 'warmup' && <Warmup />}
        {activeSub === 'price' && <Price />}
        {activeSub === 'extend' && <Extend />}
        {activeSub === 'others' && <Others />}
      </div>
    </div>
  );
};

export default FeaturesGuide;
