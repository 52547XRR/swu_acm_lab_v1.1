'use client';

import React from "react";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { DebugPanel } from "@/components/ui/debug-panel";
import { NavBarDemo } from "@/components/ui/navbar-demo";
import { BentoDemo } from "@/components/ui/bento-demo";

export default function Page() {
  return (
    <div style={{ 
      width: '100%', 
      minHeight: '100vh',
      overflow: 'auto',
      position: 'relative'
    }}>
      <BackgroundGradientAnimation>
        {/* 主要内容区域 */}
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'flex-start', 
          width: '100%', 
          minHeight: '100vh',
          position: 'relative',
          zIndex: 50,
          padding: '2rem 0',
          paddingBottom: '4rem'
        }}>
          {/* 主标题区域 */}
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h1 style={{ 
              fontSize: '6rem', 
              fontWeight: 900, 
              color: 'white', 
              marginBottom: '1.5rem',
              letterSpacing: '0.1em'
            }}>
              <span style={{
                background: 'linear-gradient(to right, white, #bfdbfe, #e9d5ff)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                ACM
              </span>
            </h1>
            
            <p style={{ 
              fontSize: '1.875rem', 
              color: 'rgba(255, 255, 255, 0.9)', 
              fontWeight: 300,
              letterSpacing: '0.1em',
              marginBottom: '2rem'
            }}>
              Programming Team
            </p>
            
            {/* 装饰线 */}
            <div style={{
              width: '8rem',
              height: '0.25rem',
              background: 'linear-gradient(to right, transparent, white, transparent)',
              margin: '0 auto 1rem auto',
              opacity: 0.6
            }}></div>
            <div style={{
              width: '4rem',
              height: '0.125rem',
              background: 'linear-gradient(to right, transparent, #93c5fd, transparent)',
              margin: '0 auto',
              opacity: 0.4
            }}></div>
          </div>

          {/* 实验室简介 */}
          <div style={{
            maxWidth: '800px',
            textAlign: 'center',
            marginBottom: '4rem',
            padding: '0 2rem'
          }}>
            <p style={{
              fontSize: '1.25rem',
              color: 'rgba(255, 255, 255, 0.8)',
              lineHeight: '1.8',
              marginBottom: '2rem'
            }}>
              我们是一个充满激情的编程团队，致力于算法竞赛、程序设计和软件开发。
              在这里，我们共同学习、共同成长，用代码改变世界。
            </p>
          </div>

          {/* 统计数据 */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '4rem',
            marginBottom: '4rem',
            flexWrap: 'wrap'
          }}>
            {[
              { number: '50+', label: '团队成员' },
              { number: '100+', label: '比赛获奖' },
              { number: '1000+', label: '解题数量' },
              { number: '5+', label: '年团队历史' }
            ].map((stat, index) => (
              <div key={index} style={{
                textAlign: 'center',
                padding: '1.5rem',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '1rem',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                minWidth: '120px'
              }}>
                <div style={{
                  fontSize: '2.5rem',
                  fontWeight: 'bold',
                  color: '#60a5fa',
                  marginBottom: '0.5rem'
                }}>
                  {stat.number}
                </div>
                <div style={{
                  fontSize: '1rem',
                  color: 'rgba(255, 255, 255, 0.8)'
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* 特色内容 */}
          <div style={{
            maxWidth: '900px',
            padding: '0 2rem'
          }}>
            <h2 style={{
              fontSize: '2rem',
              color: 'white',
              textAlign: 'center',
              marginBottom: '2rem',
              fontWeight: '600'
            }}>
              我们的特色
            </h2>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '2rem'
            }}>
              {[
                {
                  title: '算法竞赛',
                  description: '参与各类编程竞赛，提升算法思维和编程能力',
                  icon: '🏆'
                },
                {
                  title: '学习中心',
                  description: '系统化的学习资源，助你掌握编程技能',
                  icon: '📚',
                  link: '/learning'
                },
                {
                  title: '团队协作',
                  description: '培养团队合作精神，共同解决复杂问题',
                  icon: '🤝'
                },
                {
                  title: '技术创新',
                  description: '探索前沿技术，推动编程领域的发展',
                  icon: '💡'
                }
              ].map((feature, index) => {
                const content = (
                  <div key={index} style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    padding: '2rem',
                    borderRadius: '1rem',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    textAlign: 'center',
                    cursor: feature.link ? 'pointer' : 'default',
                    transition: 'all 0.3s ease'
                  }}>
                    <div style={{
                      fontSize: '3rem',
                      marginBottom: '1rem'
                    }}>
                      {feature.icon}
                    </div>
                    <h3 style={{
                      fontSize: '1.25rem',
                      color: 'white',
                      marginBottom: '1rem',
                      fontWeight: '600'
                    }}>
                      {feature.title}
                    </h3>
                    <p style={{
                      color: 'rgba(255, 255, 255, 0.8)',
                      lineHeight: '1.6'
                    }}>
                      {feature.description}
                    </p>
                  </div>
                );

                if (feature.link) {
                  return (
                    <a key={index} href={feature.link} style={{ textDecoration: 'none' }}>
                      {content}
                    </a>
                  );
                }

                return content;
              })}
            </div>
          </div>
          
          {/* Bento Grid 功能特色区域 */}
          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '4rem 0',
            position: 'relative',
            zIndex: 40,
            marginTop: '2rem'
          }}>
            <BentoDemo />
          </div>
          
          {/* 测试滚动区域 */}
          <div style={{
            height: '200px',
            background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontSize: '2rem',
            fontWeight: 'bold',
            marginTop: '2rem'
          }}>
            测试滚动区域 - 如果你能看到这个，说明滚动正常！
          </div>
        </div>
      </BackgroundGradientAnimation>
      
      {/* 导航栏 */}
      <NavBarDemo />
      
      <DebugPanel />
    </div>
  );
}
