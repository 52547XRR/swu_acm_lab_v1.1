"use client";

import React, { useState } from "react";
import { Calendar, Clock, MapPin, Users, Trophy, CheckCircle, AlertCircle } from "lucide-react";
import RegistrationFormSimple from "@/components/registration-form-simple";

interface ContestDetail {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  maxParticipants: number;
  currentParticipants: number;
  prizes: string[];
  requirements: string[];
  rules: string[];
  status: "upcoming" | "ongoing" | "completed";
}

const contestDetails: ContestDetail = {
  id: "1",
  title: "ACM程序设计大赛",
  description: "年度最重要的程序设计竞赛，考验算法思维和编程能力。比赛采用ACM-ICPC赛制，包含多道算法题目，参赛者需要在规定时间内解决尽可能多的问题。",
  date: "2024年12月15日",
  time: "09:00 - 18:00",
  location: "计算机学院实验楼A301",
  maxParticipants: 200,
  currentParticipants: 156,
  prizes: [
    "一等奖（1名）：5000元 + 证书",
    "二等奖（3名）：3000元 + 证书", 
    "三等奖（5名）：1000元 + 证书",
    "优秀奖（10名）：精美礼品 + 证书"
  ],
  requirements: [
    "在校本科生或研究生",
    "具备基础编程能力",
    "熟悉至少一种编程语言",
    "有团队合作精神"
  ],
  rules: [
    "比赛期间禁止使用手机等通讯设备",
    "可以携带纸质参考资料",
    "禁止抄袭或作弊行为",
    "遵守比赛时间安排"
  ],
  status: "upcoming"
};

export function ContestRegistration() {
  const [isRegistered, setIsRegistered] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showRegistrationForm, setShowRegistrationForm] = useState(false);

  console.log('ContestRegistration component rendered');

  const handleRegister = () => {
    console.log('Register button clicked');
    if (contestDetails.currentParticipants < contestDetails.maxParticipants) {
      setShowRegistrationForm(true);
    }
  };

  const handleRegistrationSuccess = () => {
    console.log('Registration success');
    setIsRegistered(true);
    setShowRegistrationForm(false);
  };

  const participationRate = (contestDetails.currentParticipants / contestDetails.maxParticipants) * 100;

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold text-white mb-4">比赛详情与报名</h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          了解比赛详细信息，报名参加你感兴趣的竞赛
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 左侧：比赛信息卡片 */}
        <div className="lg:col-span-2">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{contestDetails.title}</h3>
                <p className="text-gray-300 leading-relaxed">{contestDetails.description}</p>
              </div>
              <span className={`px-4 py-2 rounded-full text-sm font-medium ${
                contestDetails.status === 'upcoming' ? 'text-blue-400 bg-blue-400/10' :
                contestDetails.status === 'ongoing' ? 'text-green-400 bg-green-400/10' :
                'text-gray-400 bg-gray-400/10'
              }`}>
                {contestDetails.status === 'upcoming' ? '即将开始' :
                 contestDetails.status === 'ongoing' ? '进行中' : '已结束'}
              </span>
            </div>

            {/* 基本信息 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-gray-400 text-sm">比赛日期</p>
                  <p className="text-white font-medium">{contestDetails.date}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-green-400" />
                <div>
                  <p className="text-gray-400 text-sm">比赛时间</p>
                  <p className="text-white font-medium">{contestDetails.time}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-red-400" />
                <div>
                  <p className="text-gray-400 text-sm">比赛地点</p>
                  <p className="text-white font-medium">{contestDetails.location}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Users className="w-5 h-5 text-purple-400" />
                <div>
                  <p className="text-gray-400 text-sm">参赛人数</p>
                  <p className="text-white font-medium">
                    {contestDetails.currentParticipants}/{contestDetails.maxParticipants}
                  </p>
                </div>
              </div>
            </div>

            {/* 参与率进度条 */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300 text-sm">报名进度</span>
                <span className="text-white text-sm font-medium">{participationRate.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${participationRate}%` }}
                ></div>
              </div>
            </div>

            {/* 奖项信息 */}
            <div className="mb-8">
              <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                <Trophy className="w-5 h-5 text-yellow-400 mr-2" />
                奖项设置
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {contestDetails.prizes.map((prize, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-3 border border-white/10">
                    <p className="text-gray-300 text-sm">{prize}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* 详细信息切换 */}
            <div className="text-center">
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
              >
                {showDetails ? '收起详情' : '查看详情'}
              </button>
            </div>

            {/* 详细要求与规则 */}
            {showDetails && (
              <div className="mt-8 space-y-6 pt-6 border-t border-white/10">
                {/* 参赛要求 */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">参赛要求</h4>
                  <ul className="space-y-2">
                    {contestDetails.requirements.map((req, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <CheckCircle className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 比赛规则 */}
                <div>
                  <h4 className="text-lg font-semibold text-white mb-3">比赛规则</h4>
                  <ul className="space-y-2">
                    {contestDetails.rules.map((rule, index) => (
                      <li key={index} className="flex items-start space-x-2">
                        <AlertCircle className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-300">{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 右侧：报名区域 */}
        <div className="lg:col-span-1">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/20 sticky top-8">
            <h4 className="text-xl font-bold text-white mb-4">立即报名</h4>
            
            {isRegistered ? (
              <div className="text-center py-8">
                <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                <h5 className="text-lg font-semibold text-white mb-2">报名成功！</h5>
                <p className="text-gray-300 text-sm mb-4">
                  你已成功报名参加 {contestDetails.title}
                </p>
                <p className="text-gray-400 text-xs">
                  我们会在比赛前3天发送详细通知到你的邮箱
                </p>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <p className="text-gray-300 text-sm mb-2">剩余名额</p>
                  <p className="text-2xl font-bold text-white">
                    {contestDetails.maxParticipants - contestDetails.currentParticipants}
                  </p>
                </div>

                <button
                  onClick={handleRegister}
                  disabled={contestDetails.currentParticipants >= contestDetails.maxParticipants}
                  className={`w-full py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                    contestDetails.currentParticipants >= contestDetails.maxParticipants
                      ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white transform hover:scale-105'
                  }`}
                >
                  {contestDetails.currentParticipants >= contestDetails.maxParticipants 
                    ? '报名已满' 
                    : '立即报名'}
                </button>

                <div className="mt-4 text-center">
                  <p className="text-gray-400 text-xs">
                    报名截止时间：{contestDetails.date} 前一天
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 报名表单模态框 */}
      {showRegistrationForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold text-gray-900">比赛报名</h3>
              <button
                onClick={() => setShowRegistrationForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            
            <RegistrationFormSimple onSuccess={handleRegistrationSuccess} />
          </div>
        </div>
      )}
    </div>
  );
} 