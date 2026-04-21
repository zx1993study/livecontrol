
import React from 'react';

const Warmup: React.FC = () => {
  return (
    <section className="animate-in fade-in duration-700">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center text-red-600 shadow-sm border border-red-200">
          <i className="fa-solid fa-fire-flame-curved text-xl"></i>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">预热策略</h3>
          <p className="text-xs text-slate-400 font-medium">Pre-heat & Teaser</p>
        </div>
      </div>

      <div className="mb-8">
        <video 
          src="/video/预热键位.mp4" 
          controls 
          className="w-full rounded-lg"
        >
          您的浏览器不支持视频播放。
        </video>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-red-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-desktop text-sm"></i> 后台配置
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">精准编排直播间的预热节奏，确保每一个爆款都有充分的铺垫氛围。</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-red-50 text-red-600 flex items-center justify-center text-xs font-bold">1</span>
                <p className="text-sm text-slate-500">支持为每个预热按键独立绑定单个特定商品。</p>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-red-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-keyboard text-sm"></i> 中控操作
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">对应物理键盘第三排。四个独立键位可分别绑定单个预热商品，实现精准点火。</p>
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3 text-xs text-slate-500 bg-white p-4 rounded-xl border border-slate-100">
                <div className="w-2 h-2 rounded-full bg-red-500"></div>
                <span className="font-bold">预热1-4: 分别触发对应绑定的商品预热组件</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Warmup;
