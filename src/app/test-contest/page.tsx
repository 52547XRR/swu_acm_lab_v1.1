'use client';

import React from "react";
import { ContestCards } from "@/components/ui/contest-cards";

export default function TestContestPage() {
  return (
    <div className="min-h-screen bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8 text-center">
          比赛组件测试页面
        </h1>
        <ContestCards />
      </div>
    </div>
  );
} 