
import React from 'react';

const Others: React.FC = () => {
  return (
    <section className="animate-in fade-in duration-700 pb-8">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600 shadow-sm border border-slate-200">
          <i className="fa-solid fa-sliders text-xl"></i>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">其他设置</h3>
          <p className="text-xs text-slate-400 font-medium">Administration & Control</p>
        </div>
      </div>

      <div className="mb-8">
        <video 
          src="/video/其他指南.mp4" 
          controls 
          className="w-full rounded-lg"
        >
          您的浏览器不支持视频播放。
        </video>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-slate-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-desktop text-sm"></i> 后台配置
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">全方位掌控直播间的交互细节，从自动化评论到虚拟操控布局。</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 p-4 bg-white rounded-2xl border border-slate-100">
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold">1</span>
                <div className="flex flex-col">
                  <p className="text-sm font-bold text-slate-800">精细化评论策略</p>
                  <p className="text-xs text-slate-500 mt-1">支持设置评论循环次数与循环间隔。保存所有评论后，点击物理键即可按序列自动发送。</p>
                </div>
              </li>
              <li className="flex items-start gap-3 p-4 bg-slate-900/5 rounded-2xl border border-slate-200">
                <span className="w-6 h-6 rounded-full bg-slate-900 text-white flex items-center justify-center text-[10px]"><i className="fa-solid fa-window-restore"></i></span>
                <div className="flex flex-col">
                  <p className="text-sm font-bold text-slate-800">键盘悬浮窗</p>
                  <p className="text-xs text-slate-700/70 mt-1">后台可开启全局悬浮窗，无需物理硬件也能实时操控所有中控功能。</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-slate-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-keyboard text-sm"></i> 中控操作
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">对应物理键盘底部的功能按键。用于执行全局系统指令与评论交互。</p>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-xl border border-slate-100 flex justify-between items-center group/item hover:border-red-100 transition-colors">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">还原 (Reset)</p>
                  <p className="text-xs font-bold text-slate-700">即刻终止当前评论发送任务</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-red-50 flex items-center justify-center text-red-500 group-hover/item:bg-red-500 group-hover/item:text-white transition-all">
                  <i className="fa-solid fa-stop text-sm"></i>
                </div>
              </div>
              <div className="p-4 bg-white rounded-xl border border-slate-100 flex justify-between items-center group/item hover:border-cyan-100 transition-colors">
                <div>
                  <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">评论 (Comment)</p>
                  <p className="text-xs font-bold text-slate-700">触发后台预设的循环发送序列</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-cyan-50 flex items-center justify-center text-cyan-500 group-hover/item:bg-cyan-500 group-hover/item:text-white transition-all">
                  <i className="fa-solid fa-comments text-sm"></i>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-slate-100">
              <p className="text-[11px] text-slate-400 italic leading-relaxed">
                * 硬件底层支持 OTA 升级。配对时请同时按下"键盘悬浮窗"与"讲解1"键。指示灯亮起表示配对中，熄灭表示成功。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Others;
