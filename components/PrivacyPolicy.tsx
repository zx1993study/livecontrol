
import React from 'react';

interface PrivacyPolicyProps {
  onBack?: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onBack }) => {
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
          隐私政策
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          我们重视您的隐私，本政策说明我们如何收集、使用和保护您的个人信息
        </p>
      </div>

      {/* Content */}
      <div className="space-y-8">
        {[
          {
            title: '信息收集',
            content: '我们收集您在使用服务过程中主动提供的信息，包括但不限于：注册账号时提供的个人信息、使用服务时产生的操作记录、设备信息和日志信息等。'
          },
          {
            title: '信息使用',
            content: '我们使用收集的信息来提供、维护和改进我们的服务，处理您的请求和交易，向您发送服务相关通知，以及遵守法律法规要求。'
          },
          {
            title: '信息保护',
            content: '我们采取合理的技术措施和管理措施来保护您的个人信息安全，包括数据加密、访问控制、安全监控等措施，防止未经授权的访问、使用或披露。'
          },
          {
            title: '信息共享',
            content: '除法律法规要求或获得您的明确同意外，我们不会与第三方共享您的个人信息。我们可能会与合作伙伴共享必要的信息以提供服务，但会要求其遵守保密义务。'
          },
          {
            title: 'Cookie 使用',
            content: '我们使用 Cookie 和类似技术来改善用户体验、分析网站使用情况、提供个性化内容。您可以通过浏览器设置管理 Cookie 偏好。'
          },
          {
            title: '您的权利',
            content: '您有权访问、更正、删除您的个人信息，撤回同意，以及数据可携带。如需行使这些权利，请通过我们提供的联系方式与我们联系。'
          },
          {
            title: '政策更新',
            content: '我们可能会不时更新本隐私政策。更新后的政策将在本页面发布，重大变更时我们会通过适当方式通知您。请您定期查看本政策以了解最新信息。'
          },
          {
            title: '联系我们',
            content: '如果您对本隐私政策有任何疑问或建议，请通过我们提供的联系方式与我们联系。我们将及时处理您的反馈。'
          }
        ].map((item, idx) => (
          <div
            key={idx}
            className="bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:border-[#00f2ff] transition-all"
          >
            <h3 className="text-2xl font-bold mb-4 text-white">{item.title}</h3>
            <p className="text-slate-300 leading-relaxed">{item.content}</p>
          </div>
        ))}
      </div>

      {/* Footer Note */}
      <div className="mt-12 text-center">
        <p className="text-slate-500 text-sm">
          本隐私政策最后更新日期：{new Date().toLocaleDateString('zh-CN')}
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
