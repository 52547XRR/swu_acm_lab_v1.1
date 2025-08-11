"use client";

import Link from 'next/link';

export default function NotFound() {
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
        fontSize: '8rem',
        marginBottom: '1rem',
        color: '#ff6b6b',
        fontWeight: 'bold'
      }}>
        404
      </h1>
      
      <h2 style={{
        fontSize: '2rem',
        marginBottom: '1rem'
      }}>
        页面未找到
      </h2>
      
      <p style={{
        fontSize: '1.2rem',
        marginBottom: '2rem',
        maxWidth: '600px',
        lineHeight: '1.6'
      }}>
        抱歉，您访问的页面不存在。可能是链接错误、页面已被删除，或者您输入了错误的URL。
      </p>
      
      <div style={{
        display: 'flex',
        gap: '1rem',
        flexWrap: 'wrap',
        justifyContent: 'center'
      }}>
        <Link href="/" style={{
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          background: '#4f46e5',
          color: 'white',
          textDecoration: 'none',
          borderRadius: '0.5rem',
          transition: 'background 0.3s ease',
          display: 'inline-block'
        }}>
          返回首页
        </Link>
        
        <button
          onClick={() => window.history.back()}
          style={{
            padding: '0.75rem 1.5rem',
            fontSize: '1rem',
            background: 'rgba(255, 255, 255, 0.2)',
            color: 'white',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.5)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.3)';
          }}
        >
          返回上页
        </button>
      </div>
      
      <div style={{
        marginTop: '3rem',
        padding: '2rem',
        background: 'rgba(255, 255, 255, 0.1)',
        borderRadius: '1rem',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        maxWidth: '500px'
      }}>
        <h3 style={{
          fontSize: '1.5rem',
          marginBottom: '1rem'
        }}>
          您可能想要访问：
        </h3>
        
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          textAlign: 'left'
        }}>
          <Link href="/learning" style={{
            color: '#93c5fd',
            textDecoration: 'none',
            padding: '0.5rem',
            borderRadius: '0.25rem',
            transition: 'background 0.3s ease'
          }}>
            📚 学习中心
          </Link>
          <Link href="/training" style={{
            color: '#93c5fd',
            textDecoration: 'none',
            padding: '0.5rem',
            borderRadius: '0.25rem',
            transition: 'background 0.3s ease'
          }}>
            🏆 训练营
          </Link>
          <Link href="/contests" style={{
            color: '#93c5fd',
            textDecoration: 'none',
            padding: '0.5rem',
            borderRadius: '0.25rem',
            transition: 'background 0.3s ease'
          }}>
            🎯 比赛信息
          </Link>
          <Link href="/members" style={{
            color: '#93c5fd',
            textDecoration: 'none',
            padding: '0.5rem',
            borderRadius: '0.25rem',
            transition: 'background 0.3s ease'
          }}>
            👥 团队成员
          </Link>
        </div>
      </div>
    </div>
  );
} 