import { useEffect } from 'react';

const useSmoothScroll = () => {
  useEffect(() => {
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        
        const targetId = target.getAttribute('href')?.substring(1);
        if (!targetId) return;
        
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
          });
          
          // 更新浏览器历史记录
          history.pushState(null, '', `#${targetId}`);
        }
      }
    };

    // 为所有锚点链接添加事件监听器
    document.addEventListener('click', handleAnchorClick);
    
    // 处理页面加载时的锚点
    const handleInitialAnchor = () => {
      const hash = window.location.hash.substring(1);
      if (hash) {
        setTimeout(() => {
          const targetElement = document.getElementById(hash);
          if (targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: 'smooth'
            });
          }
        }, 100);
      }
    };

    // 页面加载完成后处理初始锚点
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', handleInitialAnchor);
    } else {
      handleInitialAnchor();
    }

    // 清理事件监听器
    return () => {
      document.removeEventListener('click', handleAnchorClick);
    };
  }, []);
};

export default useSmoothScroll;