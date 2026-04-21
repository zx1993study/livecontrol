
import React from 'react';

interface TermsOfServiceProps {
  onBack?: () => void;
}

const TermsOfService: React.FC<TermsOfServiceProps> = ({ onBack }) => {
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
          服务条款
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          使用我们的服务即表示您同意遵守以下条款和条件
        </p>
      </div>

      {/* Content */}
      <div className="space-y-8">
        {[
          {
            title: '服务说明',
            content: '徕控 Live Control 是一款智能无线中控系统，旨在为直播行业提供专业的中控解决方案。我们保留随时修改、暂停或终止服务的权利，恕不另行通知。'
          },
          {
            title: '用户注册',
            content: '使用本服务需要注册账号。您承诺提供真实、准确、完整的注册信息，并及时更新。您对您的账号和密码的安全负责，并对在您账号下发生的所有活动承担责任。'
          },
          {
            title: '使用规则',
            content: '您同意仅将本服务用于合法目的，不得用于任何非法或未经授权的目的。您不得通过本服务传播病毒、恶意代码或其他有害内容，不得干扰或破坏本服务的正常运行。'
          },
          {
            title: '知识产权',
            content: '本服务及其相关软件、文档、商标、标志等均受知识产权法保护。未经我们事先书面许可，您不得复制、修改、分发或以其他方式使用这些内容。'
          },
          {
            title: '用户内容',
            content: '您在本服务中上传或发布的内容仍归您所有。您授予我们使用、复制、分发、展示和执行这些内容的权利，以便提供和改进我们的服务。'
          },
          {
            title: '免责声明',
            content: '本服务按"现状"提供，不提供任何明示或暗示的保证。我们不保证服务不间断、及时、安全或无错误。对于因使用或无法使用本服务而造成的任何损失，我们不承担责任。'
          },
          {
            title: '责任限制',
            content: '在法律允许的最大范围内，我们对因使用或无法使用本服务而导致的任何直接、间接、偶然、特殊或后果性损害不承担责任。'
          },
          {
            title: '条款变更',
            content: '我们保留随时修改本服务条款的权利。修改后的条款将在本页面发布，继续使用本服务即表示您接受修改后的条款。'
          },
          {
            title: '终止服务',
            content: '如果您违反本服务条款，我们有权暂停或终止您的账号和访问权限。您也可以随时停止使用本服务并删除您的账号。'
          },
          {
            title: '争议解决',
            content: '本服务条款受中华人民共和国法律管辖。因本服务条款引起的任何争议，双方应友好协商解决；协商不成的，应提交有管辖权的人民法院诉讼解决。'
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
          本服务条款最后更新日期：{new Date().toLocaleDateString('zh-CN')}
        </p>
      </div>
    </div>
  );
};

export default TermsOfService;
