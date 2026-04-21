
import React from 'react';

const Talk: React.FC = () => {
  return (
    <section className="animate-in fade-in duration-700">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-cyan-100 flex items-center justify-center text-cyan-600 shadow-sm border border-cyan-200">
          <i className="fa-solid fa-microphone-lines text-xl"></i>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">讲解控制</h3>
          <p className="text-xs text-slate-400 font-medium">Talk & Product Showcase</p>
        </div>
      </div>

      <div className="mb-8">
        <video 
          src="/video/讲解键位.mp4" 
          controls 
          className="w-full rounded-lg"
        >
          您的浏览器不支持视频播放。
        </video>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-cyan-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-desktop text-sm"></i> 后台配置
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">精准控制直播间讲解弹窗的商品内容，实现主播讲到哪，中控弹到哪。</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-slate-100 hover:border-cyan-200 transition-all">
                <span className="w-6 h-6 rounded-full bg-cyan-50 text-cyan-600 flex items-center justify-center text-xs font-bold">1</span>
                <p className="text-sm text-slate-500">支持单个商品精细化讲解绑定。</p>
              </li>
              <li className="flex items-start gap-3 p-4 bg-cyan-500/5 rounded-2xl border border-cyan-100">
                <span className="w-6 h-6 rounded-full bg-cyan-500 text-white flex items-center justify-center text-[10px] shadow-sm"><i className="fa-solid fa-arrows-spin"></i></span>
                <div className="flex flex-col">
                  <p className="text-sm font-bold text-cyan-800">全讲解模式</p>
                  <p className="text-xs text-cyan-700/70 mt-1">自动循环推送选中列表，无需人工干预。</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-cyan-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-keyboard text-sm"></i> 中控操作
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">对应物理键盘首排四个按键，专为高频讲解动作设计，反馈迅速。</p>
            <div className="p-4 bg-white rounded-2xl border border-slate-100 text-center">
              <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">点按触发</p>
              <p className="text-sm font-bold text-slate-700">即刻讲解对应的商品弹窗</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Talk;
