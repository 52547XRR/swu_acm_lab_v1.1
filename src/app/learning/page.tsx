'use client';

import React from "react";
import { FeaturesSectionWithBentoGrid } from "@/components/ui/feature-section-with-bento-grid";
import { NavBarDemo } from "@/components/ui/navbar-demo";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";

export default function LearningPage() {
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
                学习中心
              </h1>
              <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                探索算法竞赛的奥秘，掌握编程技能的精髓
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg transition-colors duration-200 backdrop-blur-sm border border-white/30">
                  开始学习
                </button>
                <button className="px-8 py-3 border-2 border-white/30 hover:border-white/50 text-white font-semibold rounded-lg transition-colors duration-200 backdrop-blur-sm">
                  查看课程
                </button>
              </div>
            </div>
          </div>

          {/* 特性展示区域 */}
          <FeaturesSectionWithBentoGrid />

          {/* 学习路径区域 */}
          <div className="py-20 px-8">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  系统化学习路径
                </h2>
                <p className="text-lg text-white/80 max-w-2xl mx-auto">
                  从入门到精通，我们为你设计了完整的学习体系
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                  <div className="w-16 h-16 bg-blue-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">1</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    基础阶段
                  </h3>
                  <p className="text-white/80">
                    掌握数据结构、基础算法，建立编程思维
                  </p>
                </div>
                
                <div className="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                  <div className="w-16 h-16 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">2</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    进阶阶段
                  </h3>
                  <p className="text-white/80">
                    深入学习高级算法，提升问题解决能力
                  </p>
                </div>
                
                <div className="text-center p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                  <div className="w-16 h-16 bg-purple-400 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-white text-2xl font-bold">3</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">
                    实战阶段
                  </h3>
                  <p className="text-white/80">
                    参与竞赛实战，检验学习成果
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 统计信息区域 */}
          <div className="py-20 px-8 bg-white/10 backdrop-blur-sm border-t border-white/20">
            <div className="max-w-7xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">500+</div>
                  <div className="text-white/80">学习课程</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">1000+</div>
                  <div className="text-white/80">实践项目</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">50+</div>
                  <div className="text-white/80">专业导师</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">10000+</div>
                  <div className="text-white/80">学员数量</div>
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