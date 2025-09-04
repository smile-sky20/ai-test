import React, { useState } from 'react';
import Image from 'next/image';
import { Comment } from '@/types';

interface CommentsSectionProps {
  comments: Comment[];
}

interface CommentFormData {
  name: string;
  location: string;
  message: string;
  allowPublic: boolean;
}

const CommentsSection: React.FC<CommentsSectionProps> = ({ comments }) => {
  const [formData, setFormData] = useState<CommentFormData>({
    name: '',
    location: '',
    message: '',
    allowPublic: true
  });
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    const { name, value, type } = target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (target as HTMLInputElement).checked : value
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // 处理表单提交逻辑
    console.log('提交留言:', formData);
    // 重置表单
    setFormData({
      name: '',
      location: '',
      message: '',
      allowPublic: true
    });
  };
  
  return (
    <section id="messages" className="py-12 md:py-20 bg-dark-elevated/50">
      <div className="mb-12">
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-orbitron font-bold mb-2 text-white">
          <span className="text-neon-pink">虚拟</span> 读者留言区
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-neon-pink to-neon-purple mb-4"></div>
        <p className="text-gray-400 max-w-2xl">来自地球、火星和虚拟空间的读者们留下的思考与反馈，构成了这个不断演化的对话空间。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 留言列表 */}
        <div className="lg:col-span-2 space-y-6">
          {comments.map((comment) => (
            <div key={comment.id} className="glass-effect rounded-lg p-6 border border-neon-pink/30 hover:border-neon-pink/70 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-neon-pink/50 relative">
                  <Image 
                    src={comment.avatar} 
                    alt={`${comment.author}头像`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-orbitron text-white">{comment.author}</h4>
                    <span className="text-xs text-gray-400">来自 {comment.location}</span>
                  </div>
                  <p className="text-gray-300 mb-3">{comment.content}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-400">{comment.date}</span>
                    <div className="flex items-center gap-4">
                      <button className="text-gray-400 hover:text-neon-pink transition-colors duration-300">
                        <i className="fa fa-heart"></i> {comment.likes}
                      </button>
                      <button className="text-gray-400 hover:text-neon-blue transition-colors duration-300">
                        <i className="fa fa-reply"></i> 回复
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 留言表单 */}
        <div className="glass-effect rounded-lg p-6 border border-neon-pink/50 h-fit">
          <h3 className="text-xl font-orbitron font-semibold mb-6 text-white">留下你的思考</h3>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">用户名</label>
              <input 
                type="text" 
                id="name" 
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-dark-base border border-neon-pink/50 rounded-lg focus:outline-none focus:border-neon-pink text-white" 
                placeholder="你的昵称或ID"
                required
              />
            </div>
            
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-400 mb-1">来自</label>
              <input 
                type="text" 
                id="location" 
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-dark-base border border-neon-pink/50 rounded-lg focus:outline-none focus:border-neon-pink text-white" 
                placeholder="地球/火星/虚拟空间..."
                required
              />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">留言内容</label>
              <textarea 
                id="message" 
                name="message"
                rows={5} 
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-2 bg-dark-base border border-neon-pink/50 rounded-lg focus:outline-none focus:border-neon-pink text-white resize-none" 
                placeholder="分享你的想法、问题或建议..."
                required
              ></textarea>
            </div>
            
            <div>
              <label className="flex items-center">
                <input 
                  type="checkbox" 
                  name="allowPublic"
                  checked={formData.allowPublic}
                  onChange={handleChange}
                  className="w-4 h-4 bg-dark-base border border-neon-pink/50 rounded focus:ring-neon-pink"
                />
                <span className="ml-2 text-sm text-gray-400">允许公开显示我的留言</span>
              </label>
            </div>
            
            <button type="submit" className="w-full py-3 bg-neon-pink/20 hover:bg-neon-pink/30 text-neon-pink border border-neon-pink rounded-lg transition-all duration-300">
              发送留言 <i className="fa fa-paper-plane ml-2"></i>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CommentsSection;
    