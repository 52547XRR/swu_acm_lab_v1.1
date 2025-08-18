"use client";

import React, { useState } from "react";
import RegistrationFormSimple from "@/components/registration-form-simple";

export function ContestRegistrationSimple() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="w-full max-w-4xl mx-auto p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">比赛报名测试</h2>
        <p className="text-lg text-gray-300">这是一个简化的测试版本</p>
      </div>

      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-white mb-4">ACM程序设计大赛</h3>
          <p className="text-gray-300 mb-6">
            年度最重要的程序设计竞赛，考验算法思维和编程能力
          </p>
          
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
          >
            立即报名
          </button>
        </div>

        {/* 报名表单模态框 */}
        {showForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-gray-900">比赛报名</h3>
                <button
                  onClick={() => setShowForm(false)}
                  className="text-gray-500 hover:text-gray-700 text-xl"
                >
                  ✕
                </button>
              </div>
              
              <RegistrationFormSimple onSuccess={() => setShowForm(false)} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
} 