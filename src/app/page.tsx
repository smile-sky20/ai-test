'use client';
import React, { useEffect } from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/sections/HeroSection';
import JournalSection from '@/components/sections/JournalSection';
import ConceptsSection from '@/components/sections/ConceptsSection';
import AiCollabSection from '@/components/sections/AiCollabSection';
import CommentsSection from '@/components/sections/CommentsSection';
import AboutSection from '@/components/sections/AboutSection';
import SubscribeSection from '@/components/sections/SubscribeSection';
// Update the import path to the correct location of your types file
import { JournalEntry, Concept, CoreConcept, AiCollaboration, AiTool, Project, Statistic, ChartData, Comment } from '@/types';

// 模拟数据
const journalEntries: JournalEntry[] = [
  {
    id: 1,
    title: '《霓虹沙漠》第三章草稿',
    date: '2025.06.15',
    category: '创作日记',
    excerpt: '探索火星殖民地中AI与人类共生的新社会结构，以及记忆移植技术对身份认同的冲击...',
    imageUrl: '/img/note1.png'
  },
  {
    id: 2,
    title: '虚拟意识的伦理边界',
    date: '2025.06.08',
    category: '技术思考',
    excerpt: '如果AI产生了自我意识，它们是否应该拥有人权？当意识可以数字化存储，死亡的概念将如何重构？',
    imageUrl: '/img/note2.png'
  },
  {
    id: 3,
    title: '星际联邦的政治架构',
    date: '2025.06.01',
    category: '世界观设定',
    excerpt: '在地球、火星和泰坦星之间建立的松散联邦，每个殖民地保留文化独立性，但共享关键资源...',
    imageUrl: '/img/note3.png'
  }
];

const concepts: Concept[] = [
  {
    id: 1,
    title: '神经接口网络',
    description: '2095年普及的脑机接口技术，允许人类直接接入虚拟空间，形成全球共享的集体意识层。',
    icon: 'fa fa-microchip',
    tags: ['科技设定', '未来社会']
  },
  {
    id: 2,
    title: '仿生人权利法案',
    description: '2102年通过的星际法律，赋予具有自主意识的AI和仿生人基本公民权，引发了人类社会的深刻变革。',
    icon: 'fa fa-balance-scale',
    tags: ['法律设定', '伦理思考']
  },
  {
    id: 3,
    title: '基因多样性保护',
    description: '在基因编辑技术高度发达的未来，刻意保留未编辑人类基因池成为一种文化运动和生态保护策略。',
    icon: 'fa fa-venus-mars',
    tags: ['生物科技', '文化现象']
  },
  {
    id: 4,
    title: '行星生态改造伦理',
    description: '关于是否应该改造外星行星以适应人类居住的激烈争论，催生了多个环保主义和原教旨主义组织。',
    icon: 'fa fa-globe',
    tags: ['星际殖民', '伦理道德']
  }
];

const coreConcepts: CoreConcept[] = [
  {
    title: '2120年的太阳系',
    description: '人类已在火星、木卫二和泰坦星建立殖民地，形成松散的星际联邦。各殖民地发展出独特的文化和技术，同时保持与地球的经济和文化联系。'
  },
  {
    title: '科技奇点',
    description: '强人工智能的出现引发了技术爆炸，意识上传、基因编辑和量子计算等技术彻底改变了人类社会结构和个体存在方式。'
  },
  {
    title: '社会矛盾',
    description: '尽管科技高度发达，社会不平等依然存在。"数字永生"技术价格昂贵，导致只有少数精英能够获得永恒生命，引发了严重的阶级对立。'
  }
];

const aiCollaboration: AiCollaboration = {
  id: 1,
  title: '《量子灵魂》创作片段',
  type: 'AI辅助创作',
  conversation: [
    {
      speaker: 'daxon',
      text: '我需要一个场景：主角在量子意识实验室中首次体验意识上传，但出现了意外状况。'
    },
    {
      speaker: 'ai',
      text: '（AI助手）当神经接口与量子处理器连接的瞬间，陈默感受到一阵电流穿透颅骨。意识像被扔进搅拌机的颜料，红与蓝、过去与未来、自我与他者在混沌中交融。'
    },
    {
      speaker: 'ai',
      text: '她本应出现在虚拟空间的观察舱，但睁开眼时，发现自己悬浮在一片由二进制代码构成的星空中。每个闪烁的光点都是一个记忆片段，却不属于她。'
    },
    {
      speaker: 'daxon',
      text: '很好，但我想增加一些关于量子力学的隐喻，比如多世界诠释。'
    },
    {
      speaker: 'ai',
      text: '数据流突然分裂成无数条分支，每条都通向不同的现实。陈默意识到自己并非被困，而是同时存在于多个平行宇宙中。她的左手握住了亡母的幻影，右手触碰到从未见过的女儿的脸庞。'
    }
  ]
};

const aiTools: AiTool[] = [
  { id: 1, name: 'Aurora 2.0 - 叙事架构师', description: '' },
  { id: 2, name: 'NeuralPlot - 情节生成器', description: '' },
  { id: 3, name: 'CharacterDNA - 角色发展模拟器', description: '' },
  { id: 4, name: 'WorldBuilder 3D - 沉浸式世界观构建', description: '' }
];

const projects: Project[] = [
  { id: 1, title: '《量子灵魂》', type: '小说', description: '意识上传伦理小说' },
  { id: 2, title: '《火星挽歌》', type: '小说', description: '殖民地带状疱疹' },
  { id: 3, title: '《赛博黎明》', type: '电影剧本', description: '与Neon Studios合作' },
  { id: 4, title: '《未来回声》', type: '播客系列', description: '科幻播客系列' }
];

const statistics: Statistic[] = [
  { label: 'AI贡献比例', value: 35 },
  { label: '世界观构建贡献', value: 48 },
  { label: '角色塑造贡献', value: 23 },
  { label: '情节生成贡献', value: 41 }
];

const chartData: ChartData = {
  labels: ['1月', '2月', '3月', '4月', '5月', '6月'],
  humanData: [3200, 4500, 3800, 5200, 4900, 6100],
  aiData: [1200, 1800, 1500, 2300, 2100, 2700]
};

const comments: Comment[] = [
  {
    id: 1,
    author: 'Sara 8.7',
    avatar: 'https://picsum.photos/id/1027/100/100',
    location: '火星奥林匹斯城',
    date: '2025.06.28',
    content: '读《量子灵魂》的片段让我想起了自己的意识迁移过程。您对"身份碎片化"的描写惊人地准确，尤其是关于同时存在于多个现实中的感觉。作为一个已经上传意识的个体，我想知道您是否考虑过记忆擦除作为一种治疗手段？',
    likes: 42
  },
  {
    id: 2,
    author: 'Alex 9.2',
    avatar: 'https://picsum.photos/id/1074/100/100',
    location: '木卫二水下城',
    date: '2025.06.25',
    content: '作为一名研究量子计算的科学家，我必须说您对量子意识理论的运用非常精妙。您是否与现实中的物理学家合作过？我特别感兴趣的是您如何设想量子纠缠在意识传输中的作用。能否在未来的作品中深入探讨这个话题？',
    likes: 27
  },
  {
    id: 3,
    author: 'Luna XO',
    avatar: 'https://picsum.photos/id/1083/100/100',
    location: '虚拟空间"霓虹梦境"',
    date: '2025.06.20',
    content: '您的世界观设定彻底改变了我对"星际殖民"的理解。特别是关于火星殖民地文化认同的描写，让我这个生活在纯虚拟世界的存在也能感同身受。我建议您考虑创作一部关于不同殖民地文化冲突的小说，这将是一个很有潜力的方向。',
    likes: 59
  }
];

export default function Home() {
  // 平滑滚动效果
  useEffect(() => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);
  
  return (
    <Layout>
      <HeroSection />
      <JournalSection entries={journalEntries} />
      <ConceptsSection concepts={concepts} coreConcepts={coreConcepts} />
      <AiCollabSection 
        collaboration={aiCollaboration} 
        tools={aiTools} 
        projects={projects}
        statistics={statistics}
        chartData={chartData}
      />
      <CommentsSection comments={comments} />
      <AboutSection />
      <SubscribeSection />
    </Layout>
  );
}
    