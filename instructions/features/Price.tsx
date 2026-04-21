
import React from 'react';

const Price: React.FC = () => {
  return (
    <section className="animate-in fade-in duration-700">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 shadow-sm border border-purple-200">
          <i className="fa-solid fa-tags text-xl"></i>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">改价与库存</h3>
          <p className="text-xs text-slate-400 font-medium">Price Control & Stock</p>
        </div>
      </div>

      <div className="mb-8">
        <video 
          src="/video/改价键位.mp4" 
          controls 
          className="w-full rounded-lg"
        >
          您的浏览器不支持视频播放。
        </video>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-purple-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-desktop text-sm"></i> 后台配置
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">在憋单关键节点，实现毫秒级改价同步，确保全直播间用户体验一致。</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center text-xs font-bold">1</span>
                <p className="text-sm text-slate-500">预设多级阶梯价，根据人气随时切换。</p>
              </li>
              <li className="flex items-start gap-3 p-4 bg-purple-500/5 rounded-2xl border border-purple-100">
                <span className="w-6 h-6 rounded-full bg-purple-500 text-white flex items-center justify-center text-[10px]"><i className="fa-solid fa-bolt"></i></span>
                <div className="flex flex-col">
                  <p className="text-sm font-bold text-purple-800">支持全改价</p>
                  <p className="text-xs text-purple-700/70 mt-1">一键同步所有选中商品价格，秒杀爆发更彻底。</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-purple-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-keyboard text-sm"></i> 中控操作
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">对应物理键盘第二排。在主播高呼"3, 2, 1"时按下，极速占领用户心智。</p>
            <div className="flex gap-4 p-4 bg-purple-50 border border-purple-100 rounded-2xl">
              <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-purple-600 shadow-sm flex-shrink-0">
                <i className="fa-solid fa-stopwatch-20"></i>
              </div>
              <p className="text-xs text-purple-800/80 leading-relaxed font-medium">
                配合"全改价"键，可对直播间所有预热商品同时进行价格生效，瞬间引爆全场。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Price;
