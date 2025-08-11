"use client"

import React, { useState, useEffect } from "react";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { NavBarDemo } from "@/components/ui/navbar-demo";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, Eye, FileText, Clock } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useParams } from 'next/navigation';

interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: string;
  publishDate: string;
  image?: string;
  filename?: string;
}

export default function BlogReadPage() {
  const params = useParams();
  const [blogPost, setBlogPost] = useState<BlogPost | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchBlogPost = async () => {
      try {
        setIsLoading(true);
        const blogId = params.id as string;
        
        // 调用API获取博客内容
        const response = await fetch(`/api/blogs/${blogId}`);
        if (!response.ok) {
          throw new Error('博客不存在或已被删除');
        }
        
        const data = await response.json();
        setBlogPost(data);
      } catch (err) {
        console.error('加载博客失败:', err);
        setError('加载博客失败，请检查博客ID是否正确');
      } finally {
        setIsLoading(false);
      }
    };

    if (params.id) {
      fetchBlogPost();
    }
  }, [params.id]);

  if (isLoading) {
    return (
      <div style={{ width: '100%', minHeight: '100vh', overflow: 'auto' }}>
        <BackgroundGradientAnimation>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column',
            width: '100%', 
            minHeight: '100vh',
            position: 'relative',
            zIndex: 50,
            padding: '2rem'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100vh',
              color: 'white',
              fontSize: '1.5rem'
            }}>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <div style={{
                  width: '40px',
                  height: '40px',
                  border: '3px solid rgba(255, 255, 255, 0.3)',
                  borderTop: '3px solid white',
                  borderRadius: '50%',
                  animation: 'spin 1s linear infinite'
                }}></div>
                <span>正在加载博客...</span>
              </div>
            </div>
          </div>
        </BackgroundGradientAnimation>
        <NavBarDemo />
        <style jsx>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (error || !blogPost) {
    return (
      <div style={{ width: '100%', minHeight: '100vh', overflow: 'auto' }}>
        <BackgroundGradientAnimation>
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column',
            width: '100%', 
            minHeight: '100vh',
            position: 'relative',
            zIndex: 50,
            padding: '2rem'
          }}>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100vh',
              color: 'white',
              textAlign: 'center'
            }}>
              <FileText size={64} style={{ marginBottom: '1rem', opacity: 0.7 }} />
              <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>博客加载失败</h1>
              <p style={{ fontSize: '1.125rem', marginBottom: '2rem', opacity: 0.8 }}>
                {error || '博客不存在或已被删除'}
              </p>
              <Link href="/announcements">
                <Button variant="outline" style={{ color: 'white', borderColor: 'rgba(255, 255, 255, 0.3)' }}>
                  <ArrowLeft size={20} />
                  <span style={{ marginLeft: '0.5rem' }}>返回动态</span>
                </Button>
              </Link>
            </div>
          </div>
        </BackgroundGradientAnimation>
        <NavBarDemo />
      </div>
    );
  }

  return (
    <div style={{ width: '100%', minHeight: '100vh', overflow: 'auto' }}>
      <BackgroundGradientAnimation>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          width: '100%', 
          minHeight: '100vh',
          position: 'relative',
          zIndex: 50,
          padding: '2rem'
        }}>
          {/* 返回按钮 */}
          <div style={{ marginBottom: '2rem' }}>
            <Link href="/announcements">
              <Button variant="ghost" size="sm" style={{ color: 'white' }}>
                <ArrowLeft size={20} />
                <span style={{ marginLeft: '0.5rem' }}>返回动态</span>
              </Button>
            </Link>
          </div>

          {/* 博客内容 */}
          <div style={{
            maxWidth: '900px',
            width: '100%',
            margin: '0 auto',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1rem',
            padding: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            {/* 博客头部信息 */}
            <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
              <h1 style={{
                fontSize: '2.5rem',
                fontWeight: 'bold',
                color: 'white',
                marginBottom: '1rem',
                lineHeight: '1.2'
              }}>
                {blogPost.title}
              </h1>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '2rem',
                color: 'rgba(255, 255, 255, 0.8)',
                fontSize: '1rem',
                flexWrap: 'wrap'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <User size={16} />
                  <span>{blogPost.author}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Clock size={16} />
                  <span>{blogPost.publishDate}</span>
                </div>
              </div>
            </div>

            {/* 封面图片 */}
            {blogPost.image && (
              <div style={{ marginBottom: '2rem', textAlign: 'center' }}>
                <img
                  src={blogPost.image}
                  alt="博客封面"
                  style={{
                    width: '100%',
                    maxHeight: '400px',
                    objectFit: 'cover',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                  }}
                />
              </div>
            )}

            {/* Markdown内容 */}
            <div style={{
              color: 'rgba(255, 255, 255, 0.9)',
              lineHeight: '1.8',
              fontSize: '1.125rem'
            }}>
              <ReactMarkdown 
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({children}) => <h1 style={{color: 'white', fontSize: '2rem', marginBottom: '1rem', marginTop: '2rem'}}>{children}</h1>,
                  h2: ({children}) => <h2 style={{color: 'white', fontSize: '1.5rem', marginBottom: '0.75rem', marginTop: '1.5rem'}}>{children}</h2>,
                  h3: ({children}) => <h3 style={{color: 'white', fontSize: '1.25rem', marginBottom: '0.5rem', marginTop: '1.25rem'}}>{children}</h3>,
                  h4: ({children}) => <h4 style={{color: 'white', fontSize: '1.125rem', marginBottom: '0.5rem', marginTop: '1rem'}}>{children}</h4>,
                  p: ({children}) => <p style={{marginBottom: '1rem'}}>{children}</p>,
                  ul: ({children}) => <ul style={{marginBottom: '1rem', paddingLeft: '2rem'}}>{children}</ul>,
                  ol: ({children}) => <ol style={{marginBottom: '1rem', paddingLeft: '2rem'}}>{children}</ol>,
                  li: ({children}) => <li style={{marginBottom: '0.5rem'}}>{children}</li>,
                  strong: ({children}) => <strong style={{color: 'white', fontWeight: '600'}}>{children}</strong>,
                  em: ({children}) => <em style={{color: 'rgba(255, 255, 255, 0.8)', fontStyle: 'italic'}}>{children}</em>,
                  code: ({children}) => <code style={{backgroundColor: 'rgba(255, 255, 255, 0.1)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontFamily: 'monospace', fontSize: '0.9rem'}}>{children}</code>,
                  pre: ({children}) => <pre style={{backgroundColor: 'rgba(0, 0, 0, 0.3)', padding: '1rem', borderRadius: '0.5rem', overflow: 'auto', marginBottom: '1rem'}}>{children}</pre>,
                  blockquote: ({children}) => <blockquote style={{borderLeft: '4px solid rgba(255, 255, 255, 0.3)', paddingLeft: '1rem', marginLeft: 0, fontStyle: 'italic', backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '1rem', borderRadius: '0.5rem'}}>{children}</blockquote>,
                  a: ({children, href}) => <a href={href} style={{color: '#60a5fa', textDecoration: 'underline'}} target="_blank" rel="noopener noreferrer">{children}</a>,
                  img: ({src, alt}) => <img src={src} alt={alt} style={{maxWidth: '100%', height: 'auto', borderRadius: '0.5rem', margin: '1rem 0'}} />
                }}
              >
                {blogPost.content}
              </ReactMarkdown>
            </div>

            {/* 博客底部 */}
            <div style={{
              marginTop: '3rem',
              paddingTop: '2rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.2)',
              textAlign: 'center',
              color: 'rgba(255, 255, 255, 0.6)'
            }}>
              <p>感谢阅读！如有问题，欢迎联系ACM团队。</p>
            </div>
          </div>
        </div>
      </BackgroundGradientAnimation>
      <NavBarDemo />
    </div>
  );
} 