import RegistrationFormSimple from '@/components/registration-form-simple';

export default function TestRegistrationPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            比赛报名系统测试
          </h1>
          <p className="text-gray-600">
            点击下面的按钮测试报名功能
          </p>
        </div>
        
        <div className="flex justify-center">
          <RegistrationFormSimple />
        </div>
        
        <div className="mt-12 bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">功能说明</h2>
          <ul className="space-y-2 text-gray-600">
            <li>• 点击"立即报名"按钮打开报名表单</li>
            <li>• 填写学号、电话、邮箱信息</li>
            <li>• 提交后数据会保存到SQLite数据库</li>
            <li>• 支持表单验证和错误提示</li>
            <li>• 报名成功后自动关闭表单</li>
          </ul>
        </div>
      </div>
    </div>
  );
} 