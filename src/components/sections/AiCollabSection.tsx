import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';
import { AiCollaboration, AiTool, Project, Statistic, ChartData } from '@/types';

Chart.register(...registerables);

interface AiCollabSectionProps {
  collaboration: AiCollaboration;
  tools: AiTool[];
  projects: Project[];
  statistics: Statistic[];
  chartData: ChartData;
}

const AiCollabSection: React.FC<AiCollabSectionProps> = ({ 
  collaboration, 
  tools, 
  projects, 
  statistics,
  chartData
}) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<Chart | null>(null);
  
  useEffect(() => {
    if (chartRef.current) {
      // 如果已有图表实例，先销毁它
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
      
      const ctx = chartRef.current.getContext('2d');
      
      if (ctx) {
        chartInstanceRef.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels: chartData.labels,
            datasets: [{
              label: '人类创作字数',
              data: chartData.humanData,
              borderColor: '#00f0ff',
              backgroundColor: 'rgba(0, 240, 255, 0.1)',
              tension: 0.3,
              fill: true
            }, {
              label: 'AI辅助字数',
              data: chartData.aiData,
              borderColor: '#bf00ff',
              backgroundColor: 'rgba(191, 0, 255, 0.1)',
              tension: 0.3,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                labels: {
                  color: '#f0f0f0'
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: {
                  color: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                  color: '#f0f0f0'
                }
              },
              x: {
                grid: {
                  color: 'rgba(255, 255, 255, 0.1)'
                },
                ticks: {
                  color: '#f0f0f0'
                }
              }
            }
          }
        });
      }
    }
    
    // 清理函数：组件卸载时销毁图表
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [chartData]);
  
  return (
    <section id="ai-collab" className="py-12 md:py-20">
      <div className="mb-12">
        <h2 className="text-[clamp(1.5rem,3vw,2rem)] font-orbitron font-bold mb-2 text-white">
          <span className="text-neon-purple">AI</span> 共创
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-neon-purple to-neon-blue mb-4"></div>
        <p className="text-gray-400 max-w-2xl">探索人类创造力与AI辅助之间的平衡点，展示协作创作过程中的灵感迸发与技术实现。</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 创作统计 */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass-effect rounded-lg p-6 border border-neon-purple/30">
            <h3 className="text-xl font-orbitron font-semibold mb-4 text-white">创作统计</h3>
            <div className="grid grid-cols-2 gap-4">
              {statistics.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-orbitron text-neon-purple mb-1">{stat.value}%</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* AI工具 */}
          <div className="glass-effect rounded-lg p-6 border border-neon-purple/30">
            <h3 className="text-xl font-orbitron font-semibold mb-4 text-white">AI创作工具</h3>
            <div className="space-y-3">
              {tools.map((tool) => (
                <div key={tool.id} className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-neon-purple rounded-full"></div>
                  <span className="text-gray-300">{tool.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 创作图表 */}
        <div className="lg:col-span-2">
          <div className="glass-effect rounded-lg p-6 border border-neon-purple/30 h-full">
            <h3 className="text-xl font-orbitron font-semibold mb-4 text-white">近半年创作趋势</h3>
            <div className="h-80">
              <canvas ref={chartRef}></canvas>
            </div>
          </div>
        </div>
      </div>

      {/* 创作项目 */}
      <div className="mt-12">
        <h3 className="text-xl font-orbitron font-semibold mb-6 text-white">进行中的项目</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {projects.map((project) => (
            <div key={project.id} className="glass-effect rounded-lg p-4 border border-neon-purple/30 hover:border-neon-purple/70 transition-all duration-300">
              <div className="text-neon-purple font-orbitron mb-2">{project.type}</div>
              <h4 className="text-white font-semibold mb-2">{project.title}</h4>
              <p className="text-gray-300 text-sm">{project.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI协作对话 */}
      <div className="mt-12">
        <h3 className="text-xl font-orbitron font-semibold mb-6 text-white">创作对话片段</h3>
        <div className="glass-effect rounded-lg p-6 border border-neon-purple/30">
          <div className="space-y-6">
            {collaboration.conversation.map((message, index) => (
              <div key={index} className={`flex ${message.speaker === 'daxon' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-lg p-4 ${message.speaker === 'daxon' ? 'bg-neon-blue/20 border border-neon-blue/30' : 'bg-neon-purple/20 border border-neon-purple/30'}`}>
                  <div className="font-orbitron text-sm mb-1">
                    {message.speaker === 'daxon' ? 'DAXON' : 'AURORA'}
                  </div>
                  <p className="text-gray-100">{message.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AiCollabSection;