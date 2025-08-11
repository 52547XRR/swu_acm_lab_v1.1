import React from "react";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { NavBarDemo } from "@/components/ui/navbar-demo";

export default function Page() {
  return (
    <div style={{ width: '100%', minHeight: '100vh', overflow: 'auto' }}>
      <BackgroundGradientAnimation>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          width: '100%', 
          minHeight: '100vh',
          position: 'relative',
          zIndex: 50,
          padding: '2rem 0'
        }}>
          {/* 页面标题区域 */}
          <div className="relative pt-20 pb-16 px-8">
            <div className="max-w-7xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                Hello ACM Lab!
              </h1>
              <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                探索算法竞赛的奥秘，掌握编程技能的精髓
              </p>
            </div>
          </div>

          {/* 欢迎信息区域 */}
          <div className="py-20 px-8">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                欢迎来到ACM实验室
              </h2>
              <p className="text-lg text-white/80 leading-relaxed mb-8">
                我们致力于培养优秀的算法竞赛选手，提供系统化的学习资源和专业的指导。
                无论你是初学者还是经验丰富的程序员，这里都有适合你的学习路径。
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-3">算法竞赛</h3>
                  <p className="text-white/80">参与各类编程竞赛，提升实战能力</p>
                </div>
                <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-3">技能培训</h3>
                  <p className="text-white/80">系统学习数据结构与算法</p>
                </div>
                <div className="p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-3">团队协作</h3>
                  <p className="text-white/80">与志同道合的伙伴一起成长</p>
                </div>
              </div>
            </div>
          </div>

          {/* 快速导航区域 */}
          <div className="py-20 px-8">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  快速导航
                </h2>
                <p className="text-lg text-white/80 max-w-2xl mx-auto">
                  快速访问各个功能模块，开始你的学习之旅
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors duration-200">
                  <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">📚</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">学习中心</h3>
                  <p className="text-white/80">系统化学习路径和丰富资源</p>
                </div>
                
                <div className="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors duration-200">
                  <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">🏆</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">比赛信息</h3>
                  <p className="text-white/80">最新竞赛资讯和报名信息</p>
                </div>
                
                <div className="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors duration-200">
                  <div className="w-16 h-16 bg-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">👥</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">团队成员</h3>
                  <p className="text-white/80">认识实验室的优秀成员</p>
                </div>
                
                <div className="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-colors duration-200">
                  <div className="w-16 h-16 bg-orange-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl">📢</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">动态公告</h3>
                  <p className="text-white/80">最新动态和重要通知</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </BackgroundGradientAnimation>
      
      {/* 导航栏 */}
      <NavBarDemo />
    </div>
  );
}

