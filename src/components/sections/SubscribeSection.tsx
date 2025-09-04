import React, { useState } from 'react';

interface SubscribeFormData {
  email: string;
}

const SubscribeSection: React.FC = () => {
  const [formData, setFormData] = useState<SubscribeFormData>({
    email: ''
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 处理表单提交逻辑
    console.log('订阅提交:', formData);
    // 重置表单
    setFormData({
      email: ''
    });
  };
  
  return (
    <section id="subscribe" className="py-12 md:py-20 bg-dark-elevated/80">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-orbitron font-bold mb-4 text-white">
          订阅 <span className="text-neon-blue animate-glow">未来更新</span>
        </h2>
        <p className="text-gray-300 mb-8 max-w-2xl mx-auto">获取最新的写作进展、世界观设定和独家内容，直接发送到你的神经接口或邮箱。</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
          <input 
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="你的神经ID或电子邮箱" 
            className="flex-grow px-4 py-3 bg-dark-base border border-neon-blue/50 rounded-lg focus:outline-none focus:border-neon-blue text-white"
            required
          />
          <button type="submit" className="px-6 py-3 bg-neon-blue hover:bg-neon-blue/80 text-dark-base font-medium rounded-lg transition-all duration-300 whitespace-nowrap">
            加入观察名单 <i className="fa fa-rocket ml-2"></i>
          </button>
        </form>
        
        <p className="text-xs text-gray-400 mt-4">我们尊重你的隐私，绝不会分享你的信息。你可以随时取消订阅。</p>
      </div>
    </section>
  );
};

export default SubscribeSection;
    