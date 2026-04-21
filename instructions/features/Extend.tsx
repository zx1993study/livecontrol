
import React from 'react';

const Extend: React.FC = () => {
  return (
    <section className="animate-in fade-in duration-700">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-sm border border-blue-200">
          <i className="fa-solid fa-wand-magic-sparkles text-xl"></i>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-slate-900">扩展功能</h3>
          <p className="text-xs text-slate-400 font-medium">Advanced & Customizable</p>
        </div>
      </div>

      <div className="mb-8">
        <video 
          src="/video/扩展键位.mp4" 
          controls 
          className="w-full rounded-lg"
        >
          您的浏览器不支持视频播放。
        </video>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-blue-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-desktop text-sm"></i> 后台配置
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">支持将 "扩展1-3" 键位灵活自定义，满足直播间个性化操作需求。</p>
            <div className="grid grid-cols-2 gap-3">
              {['讲解', '改价', '预热', '评论', '播放音频'].map((item) => (
                <div key={item} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-slate-100">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                  <span className="text-xs font-medium text-slate-600">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200/60 rounded-[32px] overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col group">
          <div className="p-8 md:p-10 flex-grow">
            <h4 className="text-blue-600 font-bold mb-4 flex items-center gap-2">
              <i className="fa-solid fa-keyboard text-sm"></i> 中控操作
            </h4>
            <p className="text-sm text-slate-600 mb-6 leading-relaxed">对应物理键盘第四排。支持三个独立自定义键位（扩展1、2、3），一触即达。</p>
            <div className="p-5 bg-blue-50 rounded-2xl border border-blue-100">
              <p className="text-[10px] text-blue-800 font-bold uppercase mb-2 tracking-widest">操作逻辑</p>
              <p className="text-xs text-blue-700 leading-relaxed italic">
                "无需离开当前操作流，即可触发预设的宏指令，无论是播放背景音还是快速回复粉丝评论，皆在指尖。"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Extend;
