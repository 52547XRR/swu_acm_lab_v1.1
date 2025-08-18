'use client';

import { useState } from 'react';

export default function TestErrorPage() {
  const [shouldError, setShouldError] = useState(false);

  if (shouldError) {
    throw new Error('这是一个测试错误，用于验证错误处理组件');
  }

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '2rem',
      textAlign: 'center'
    }}>
      <h1 style={{
        fontSize: '3rem',
        marginBottom: '2rem'
      }}>
        错误处理测试页面
      </h1>
      
      <p style={{
        fontSize: '1.2rem',
        marginBottom: '2rem',
        maxWidth: '600px',
        lineHeight: '1.6'
      }}>
        这个页面用于测试错误处理组件是否正常工作。点击下面的按钮可以触发一个测试错误。
      </p>
      
      <button
        onClick={() => setShouldError(true)}
        style={{
          padding: '1rem 2rem',
          fontSize: '1.2rem',
          background: '#ff6b6b',
          color: 'white',
          border: 'none',
          borderRadius: '0.5rem',
          cursor: 'pointer',
          transition: 'background 0.3s ease'
        }}
        onMouseOver={(e) => e.currentTarget.style.background = '#ff5252'}
        onMouseOut={(e) => e.currentTarget.style.background = '#ff6b6b'}
      >
        触发测试错误
      </button>
      
      <div style={{
        marginTop: '3rem',
        padding: '2rem',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '1rem',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        maxWidth: '600px'
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          marginBottom: '1rem'
        }}>
          测试说明
        </h3>
        <ul style={{
          textAlign: 'left',
          lineHeight: '1.6'
        }}>
          <li>点击"触发测试错误"按钮会抛出一个错误</li>
          <li>错误应该被 error.tsx 组件捕获并显示</li>
          <li>你应该能看到错误信息和重试按钮</li>
          <li>点击重试按钮可以恢复页面</li>
        </ul>
      </div>
    </div>
  );
} 