'use client';

import React, { useState } from "react";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { NavBarDemo } from "@/components/ui/navbar-demo";
import { Component as Masonry } from "@/components/ui/masonry";
import { Code, Briefcase, Camera, Users } from 'lucide-react';

// 算法组成员数据
const algorithmMembers = [
  { 
    id: 1, 
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop', 
    height: 400,
    name: '张明',
    role: '算法竞赛专家',
    description: 'ACM-ICPC金牌教练，数据结构与算法专家'
  },
  { 
    id: 3, 
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=300&fit=crop', 
    height: 300,
    name: '王强',
    role: '算法教练',
    description: '数据结构与算法专家，竞赛培训师'
  },
  { 
    id: 6, 
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&h=300&fit=crop', 
    height: 300,
    name: '赵敏',
    role: '机器学习专家',
    description: '算法优化专家，数据挖掘工程师'
  },
  { 
    id: 10, 
    image: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=400&h=400&fit=crop', 
    height: 400,
    name: '郑浩',
    role: '算法安全专家',
    description: '密码学算法专家，安全算法研究员'
  }
];

// 项目组成员数据
const projectMembers = [
  { 
    id: 2, 
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=300&fit=crop', 
    height: 300,
    name: '李华',
    role: '技术总监',
    description: '全栈开发工程师，系统架构专家'
  },
  { 
    id: 4, 
    image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=300&fit=crop', 
    height: 300,
    name: '陈静',
    role: '前端开发',
    description: 'React专家，UI/UX设计师'
  },
  { 
    id: 5, 
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=300&fit=crop', 
    height: 300,
    name: '刘伟',
    role: '后端开发',
    description: 'Node.js专家，数据库优化师'
  },
  { 
    id: 7, 
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=200&fit=crop', 
    height: 200,
    name: '孙丽',
    role: '产品经理',
    description: '用户体验专家，产品规划师'
  },
  { 
    id: 8, 
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop', 
    height: 300,
    name: '周杰',
    role: '运维工程师',
    description: 'DevOps专家，系统管理员'
  },
  { 
    id: 9, 
    image: 'https://images.unsplash.com/photo-1546961329-78bef0414d7c?w=400&h=200&fit=crop', 
    height: 200,
    name: '吴芳',
    role: '测试工程师',
    description: '自动化测试专家，质量保证师'
  },
  { 
    id: 11, 
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=250&fit=crop', 
    height: 250,
    name: '马超',
    role: '移动开发',
    description: 'iOS/Android开发专家，跨平台工程师'
  },
  { 
    id: 12, 
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=350&fit=crop', 
    height: 350,
    name: '林涛',
    role: '区块链开发',
    description: '智能合约专家，去中心化应用开发者'
  }
];

// 日常生活照数据
const dailyLifePhotos = [
  { 
    id: 'daily1', 
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=300&fit=crop', 
    height: 300,
    name: '团队聚餐',
    role: '欢乐时光',
    description: '实验室成员聚餐，分享美食与快乐'
  },
  { 
    id: 'daily2', 
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=250&fit=crop', 
    height: 250,
    name: '学习讨论',
    role: '知识分享',
    description: '团队成员一起讨论算法问题'
  },
  { 
    id: 'daily3', 
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop', 
    height: 300,
    name: '户外活动',
    role: '团队建设',
    description: '实验室户外团建活动'
  },
  { 
    id: 'daily4', 
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop', 
    height: 200,
    name: '比赛现场',
    role: '竞赛时刻',
    description: '参加ACM竞赛的精彩瞬间'
  },
  { 
    id: 'daily5', 
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=350&fit=crop', 
    height: 350,
    name: '实验室日常',
    role: '工作环境',
    description: '实验室的日常工作环境'
  },
  { 
    id: 'daily6', 
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=300&fit=crop', 
    height: 300,
    name: '项目展示',
    role: '成果展示',
    description: '展示团队项目的精彩成果'
  }
];

// 侧边栏导航项
const sidebarItems = [
  { id: 'algorithm', name: '算法组', icon: Code, description: '算法竞赛专家团队' },
  { id: 'project', name: '项目组', icon: Briefcase, description: '项目开发技术团队' },
  { id: 'daily', name: '日常生活', icon: Camera, description: '团队生活精彩瞬间' }
];

export default function MembersPage() {
  const [activeTab, setActiveTab] = useState('algorithm');

  const getCurrentData = () => {
    switch (activeTab) {
      case 'algorithm':
        return algorithmMembers;
      case 'project':
        return projectMembers;
      case 'daily':
        return dailyLifePhotos;
      default:
        return algorithmMembers;
    }
  };

  const getCurrentTitle = () => {
    switch (activeTab) {
      case 'algorithm':
        return '算法组团队';
      case 'project':
        return '项目组团队';
      case 'daily':
        return '日常生活照';
      default:
        return '算法组团队';
    }
  };

  const getCurrentDescription = () => {
    switch (activeTab) {
      case 'algorithm':
        return '这里是ACM实验室的算法竞赛专家团队，专注于数据结构、算法优化和竞赛培训';
      case 'project':
        return '这里是ACM实验室的项目开发技术团队，负责各类软件项目的设计与实现';
      case 'daily':
        return '记录ACM实验室成员的精彩生活瞬间，展现团队的活力与凝聚力';
      default:
        return '这里是ACM实验室的算法竞赛专家团队';
    }
  };

  return (
    <div style={{ width: '100%', height: '100vh', overflow: 'auto' }}>
      <BackgroundGradientAnimation>
        <div style={{ 
          display: 'flex', 
          width: '100%', 
          minHeight: '100vh',
          position: 'relative',
          zIndex: 50,
          padding: '2rem 0'
        }}>
          {/* 侧边栏导航 */}
          <div style={{
            width: '280px',
            minHeight: '100vh',
            background: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRight: '1px solid rgba(255, 255, 255, 0.2)',
            padding: '2rem 1rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div style={{
              textAlign: 'center',
              marginBottom: '2rem',
              padding: '1rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <Users size={32} color="white" style={{ marginBottom: '0.5rem' }} />
              <h2 style={{
                fontSize: '1.5rem',
                fontWeight: 'bold',
                color: 'white',
                margin: 0
              }}>
                团队导航
              </h2>
            </div>

            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem',
                    background: isActive ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                    border: isActive ? '1px solid rgba(255, 255, 255, 0.3)' : '1px solid transparent',
                    borderRadius: '12px',
                    color: 'white',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    textAlign: 'left',
                    width: '100%'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  <Icon size={24} color={isActive ? '#60a5fa' : 'white'} />
                  <div>
                    <div style={{
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      marginBottom: '0.25rem'
                    }}>
                      {item.name}
                    </div>
                    <div style={{
                      fontSize: '0.875rem',
                      opacity: 0.8
                    }}>
                      {item.description}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 主内容区域 */}
          <div style={{
            flex: 1,
            padding: '0 2rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}>
            {/* 页面标题 */}
            <div style={{
              textAlign: 'center',
              marginBottom: '2rem',
              width: '100%'
            }}>
              <h1 style={{ 
                fontSize: '3rem', 
                fontWeight: 'bold', 
                color: 'white', 
                marginBottom: '1rem'
              }}>
                {getCurrentTitle()}
              </h1>
              <p style={{ 
                fontSize: '1.2rem', 
                color: 'rgba(255, 255, 255, 0.8)', 
                maxWidth: '600px',
                margin: '0 auto'
              }}>
                {getCurrentDescription()}
              </p>
            </div>
            
            {/* Masonry团队成员展示 */}
            <div style={{
              width: '100%',
              maxWidth: '1200px',
              background: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
              <Masonry data={getCurrentData()} />
            </div>
          </div>
        </div>
      </BackgroundGradientAnimation>
      <NavBarDemo />
    </div>
  );
}
