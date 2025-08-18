"use client";

import React from "react";
import { TrendingUp, Award, Users, Calendar, Target, Star } from "lucide-react";

interface StatItem {
  icon: React.ReactNode;
  label: string;
  value: string;
  description: string;
  color: string;
}

const statsData: StatItem[] = [
  {
    icon: <Users className="w-8 h-8" />,
    label: "总参与人数",
    value: "1,247",
    description: "累计参与比赛的学生",
    color: "text-blue-400"
  },
  {
    icon: <Award className="w-8 h-8" />,
    label: "获奖人数",
    value: "89",
    description: "在各种比赛中获得奖项",
    color: "text-yellow-400"
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    label: "技能提升",
    value: "95%",
    description: "参与者的编程技能提升率",
    color: "text-green-400"
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    label: "比赛场次",
    value: "24",
    description: "今年举办的比赛数量",
    color: "text-purple-400"
  },
  {
    icon: <Target className="w-8 h-8" />,
    label: "完成率",
    value: "87%",
    description: "比赛完成率",
    color: "text-red-400"
  },
  {
    icon: <Star className="w-8 h-8" />,
    label: "满意度",
    value: "4.8/5",
    description: "参与者对比赛的评价",
    color: "text-pink-400"
  }
];

export function ContestStats() {
  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">比赛统计</h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          通过数据了解我们的比赛成果和影响力
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {statsData.map((stat, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-2xl border border-white/20 bg-white/5 backdrop-blur-sm p-6 hover:bg-white/10 transition-all duration-300"
          >
            {/* 背景装饰 */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            
            {/* 图标 */}
            <div className={`${stat.color} mb-4`}>
              {stat.icon}
            </div>
            
            {/* 数值 */}
            <div className="text-3xl font-bold text-white mb-2">
              {stat.value}
            </div>
            
            {/* 标签 */}
            <div className="text-lg font-semibold text-white mb-2">
              {stat.label}
            </div>
            
            {/* 描述 */}
            <div className="text-sm text-gray-300">
              {stat.description}
            </div>
            
            {/* 悬停效果 */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-2xl transition-all duration-300" />
          </div>
        ))}
      </div>

      {/* 额外信息 */}
      <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">比赛类型分布</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">算法竞赛</span>
              <div className="flex items-center">
                <div className="w-32 bg-gray-700 rounded-full h-2 mr-3">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <span className="text-white text-sm">60%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">项目开发</span>
              <div className="flex items-center">
                <div className="w-32 bg-gray-700 rounded-full h-2 mr-3">
                  <div className="bg-green-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
                <span className="text-white text-sm">25%</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">创新挑战</span>
              <div className="flex items-center">
                <div className="w-32 bg-gray-700 rounded-full h-2 mr-3">
                  <div className="bg-purple-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                </div>
                <span className="text-white text-sm">15%</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">参与趋势</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-gray-300">2022年</span>
              <span className="text-white">156人</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">2023年</span>
              <span className="text-white">289人</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-300">2024年</span>
              <span className="text-white">802人</span>
            </div>
            <div className="pt-2">
              <div className="text-green-400 text-sm font-medium">
                ↑ 同比增长 177%
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 