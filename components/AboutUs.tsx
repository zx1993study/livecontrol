
import React from 'react';

interface AboutUsProps {
  onBack?: () => void;
}

const AboutUs: React.FC<AboutUsProps> = ({ onBack }) => {
  return (
    <div className="max-w-7xl mx-auto px-[5%] py-16 animate-in fade-in duration-700">
      {/* Top Action Bar with Back Button */}
      <div className="flex items-center mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 rounded-full text-slate-500 hover:text-cyan-600 hover:bg-cyan-50 transition-all group font-bold text-sm"
        >
          <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
          返回首页
        </button>
      </div>

      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-[#00f2ff] to-[#bd00ff] bg-clip-text text-transparent">
          关于我们
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          重新定义助播中控体验，为每一场高转化直播提供最稳健的技术基石
        </p>
      </div>

      {/* Company Introduction */}
      <div className="bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-3xl p-8 md:p-12 mb-12">
        <h2 className="text-3xl font-bold mb-6 text-white">公司简介</h2>
        <div className="text-slate-300 space-y-4 leading-relaxed">
          <p>
            武汉有易思网络科技有限公司是一家专注于直播中控系统研发的创新型科技企业。我们致力于为直播行业提供专业、高效、智能的中控解决方案。
          </p>
          <p>
            凭借深厚的技术积累和对直播行业的深刻理解，我们打造了徕控 Live Control 智能无线中控系统，帮助主播和助播团队提升直播效率，优化直播体验，实现更高的转化率。
          </p>
        </div>
      </div>

      {/* Core Values */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        {[
          {
            icon: 'fa-lightbulb',
            title: '创新驱动',
            desc: '持续技术创新，引领行业发展方向'
          },
          {
            icon: 'fa-users',
            title: '用户至上',
            desc: '以用户需求为中心，打造极致体验'
          },
          {
            icon: 'fa-shield-halved',
            title: '品质保障',
            desc: '严格品控体系，确保产品稳定性'
          }
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-[#00f2ff] transition-all hover:-translate-y-2"
          >
            <div className="w-14 h-14 bg-gradient-to-br from-[#00f2ff] to-[#bd00ff] rounded-xl flex items-center justify-center mb-6 text-2xl text-white">
              <i className={`fa-solid ${item.icon}`}></i>
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">{item.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AboutUs;
