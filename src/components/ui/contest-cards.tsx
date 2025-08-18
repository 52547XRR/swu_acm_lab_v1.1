"use client";

import React from "react";
import { EvervaultCard, Icon } from "./evervault-card";
import { Trophy, Users, Calendar, Target } from "lucide-react";

interface ContestInfo {
  id: string;
  title: string;
  description: string;
  date: string;
  participants: number;
  difficulty: string;
  prize: string;
  status: "upcoming" | "ongoing" | "completed";
}

const contestData: ContestInfo[] = [
  {
    id: "1",
    title: "ACM程序设计大赛",
    description: "年度最重要的程序设计竞赛，考验算法思维和编程能力",
    date: "2024年12月15日",
    participants: 156,
    difficulty: "困难",
    prize: "一等奖：5000元",
    status: "upcoming"
  },
  {
    id: "2",
    title: "新手编程挑战赛",
    description: "专为编程初学者设计的友好竞赛，提升基础技能",
    date: "2024年11月20日",
    participants: 89,
    difficulty: "简单",
    prize: "参与奖：精美礼品",
    status: "upcoming"
  },
  {
    id: "3",
    title: "算法思维训练营",
    description: "为期一周的算法训练，包含每日挑战和专家指导",
    date: "2024年10月8日",
    participants: 234,
    difficulty: "中等",
    prize: "结业证书 + 推荐信",
    status: "ongoing"
  },
  {
    id: "4",
    title: "团队协作编程赛",
    description: "3人团队协作编程，培养团队合作精神",
    date: "2024年9月25日",
    participants: 45,
    difficulty: "中等",
    prize: "团队奖金：3000元",
    status: "completed"
  }
];

export function ContestCards() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "upcoming":
        return "text-blue-500";
      case "ongoing":
        return "text-green-500";
      case "completed":
        return "text-gray-500";
      default:
        return "text-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "upcoming":
        return "即将开始";
      case "ongoing":
        return "进行中";
      case "completed":
        return "已结束";
      default:
        return "未知";
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-white mb-4">比赛信息</h2>
        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
          参与各种编程竞赛，挑战自我，提升技能，与优秀选手同台竞技
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {contestData.map((contest) => (
          <div
            key={contest.id}
            className="border border-white/20 rounded-2xl p-6 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(contest.status)} bg-white/10`}>
                {getStatusText(contest.status)}
              </span>
              <Trophy className="w-5 h-5 text-yellow-400" />
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">{contest.title}</h3>
            <p className="text-gray-300 text-sm mb-4 line-clamp-3">{contest.description}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-400">
                <Calendar className="w-4 h-4 mr-2" />
                {contest.date}
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Users className="w-4 h-4 mr-2" />
                {contest.participants} 人参与
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Target className="w-4 h-4 mr-2" />
                难度：{contest.difficulty}
              </div>
            </div>
            
            <div className="text-center">
              <span className="text-yellow-400 text-sm font-medium">{contest.prize}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <h3 className="text-2xl font-bold text-white mb-8">互动体验</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="border border-black/[0.2] dark:border-white/[0.2] flex flex-col items-start p-4 relative h-[20rem] rounded-2xl bg-white/5 backdrop-blur-sm">
            <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white" />
            <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white" />
            <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white" />
            <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white" />
            
            <EvervaultCard text="ACM" className="w-full h-full" />
            
            <h4 className="text-white mt-4 text-sm font-light text-center w-full">
              悬停卡片体验炫酷的动画效果
            </h4>
          </div>

          <div className="border border-black/[0.2] dark:border-white/[0.2] flex flex-col items-start p-4 relative h-[20rem] rounded-2xl bg-white/5 backdrop-blur-sm">
            <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white" />
            <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white" />
            <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white" />
            <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white" />
            
            <EvervaultCard text="竞赛" className="w-full h-full" />
            
            <h4 className="text-white mt-4 text-sm font-light text-center w-full">
              探索更多交互式元素
            </h4>
          </div>

          <div className="border border-black/[0.2] dark:border-white/[0.2] flex flex-col items-start p-4 relative h-[20rem] rounded-2xl bg-white/5 backdrop-blur-sm">
            <Icon className="absolute h-6 w-6 -top-3 -left-3 text-white" />
            <Icon className="absolute h-6 w-6 -bottom-3 -left-3 text-white" />
            <Icon className="absolute h-6 w-6 -top-3 -right-3 text-white" />
            <Icon className="absolute h-6 w-6 -bottom-3 -right-3 text-white" />
            
            <EvervaultCard text="编程" className="w-full h-full" />
            
            <h4 className="text-white mt-4 text-sm font-light text-center w-full">
              体验现代Web动画技术
            </h4>
          </div>
        </div>
      </div>
    </div>
  );
} 