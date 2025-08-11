"use client"

import React, { useState, useEffect } from "react";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { NavBarDemo } from "@/components/ui/navbar-demo";
import { Button } from "@/components/ui/button";
import { Plus, FileText, Calendar, User, Eye } from "lucide-react";
import Link from "next/link";

interface BlogPost {
  id: string;
  title: string;
  content: string;
  author: string;
  publishDate: string;
  image?: string;
}

export default function AnnouncementsPage() {
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/blogs');
        if (!response.ok) {
          throw new Error('获取博客列表失败');
        }
        const data = await response.json();
        setBlogPosts(data.blogs || []);
      } catch (err) {
        console.error('获取博客列表失败:', err);
        setError('加载博客列表失败，请刷新页面重试');
        // 使用默认数据作为后备
        setBlogPosts([
          {
            id: '1',
            title: 'ACM实验室2024年春季招新开始啦！',
            content: '我们正在寻找对编程充满热情的新成员...',
            author: 'ACM团队',
            publishDate: '2024-03-15',
            image: '/api/placeholder/300/200'
          },
          {
            id: '2',
            title: '本周算法训练：动态规划专题',
            content: '本周我们将重点学习动态规划算法...',
            author: '算法组',
            publishDate: '2024-03-10',
            image: '/api/placeholder/300/200'
          },
          {
            id: '3',
            title: '2024年ICPC区域赛报名通知',
            content: '2024年ICPC区域赛报名工作即将开始...',
            author: '竞赛组',
            publishDate: '2024-03-05',
            image: '/api/placeholder/300/200'
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, []);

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
          {/* 页面标题和操作按钮 */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '3rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <div>
              <h1 style={{ 
                fontSize: '4rem', 
                fontWeight: 'bold', 
                color: 'white', 
                marginBottom: '1rem',
                textAlign: 'left'
              }}>
                团队动态
              </h1>
              <p style={{ 
                fontSize: '1.25rem', 
                color: 'rgba(255, 255, 255, 0.8)', 
                maxWidth: '600px'
              }}>
                了解ACM实验室的最新动态、比赛信息、学习资源和团队活动
              </p>
            </div>
            
            <Link href="/announcements/blog">
              <Button size="lg" style={{
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                color: 'white',
                padding: '1rem 2rem',
                fontSize: '1.125rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <Plus size={20} />
                发布博客
              </Button>
            </Link>
          </div>

          {/* 错误提示 */}
          {error && (
            <div style={{
              padding: '1rem',
              backgroundColor: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.5)',
              borderRadius: '0.5rem',
              color: 'white',
              marginBottom: '2rem',
              textAlign: 'center'
            }}>
              {error}
            </div>
          )}

          {/* 博客列表 */}
          {isLoading ? (
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '400px'
            }}>
              <div style={{
                fontSize: '1.5rem',
                color: 'white',
                textAlign: 'center'
              }}>
                正在加载博客列表...
              </div>
            </div>
          ) : blogPosts.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '400px',
              textAlign: 'center'
            }}>
              <div style={{
                fontSize: '1.5rem',
                color: 'rgba(255, 255, 255, 0.7)',
                marginBottom: '1rem'
              }}>
                暂无博客内容
              </div>
              <p style={{
                fontSize: '1rem',
                color: 'rgba(255, 255, 255, 0.5)',
                marginBottom: '2rem'
              }}>
                点击上方"发布博客"按钮开始创建第一篇博客
              </p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
              gap: '2rem',
              marginBottom: '3rem'
            }}>
              {blogPosts.map((post) => (
                <Link key={post.id} href={`/announcements/blog/${post.id}`} style={{ textDecoration: 'none' }}>
                  <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '1rem',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    transition: 'transform 0.2s, box-shadow 0.2s',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  >
                    {/* 博客封面图片 */}
                    {post.image ? (
                      <div style={{
                        width: '100%',
                        height: '200px',
                        overflow: 'hidden',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                      }}>
                        <img
                          src={post.image}
                          alt={post.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'transform 0.3s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.transform = 'scale(1.05)';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.transform = 'scale(1)';
                          }}
                        />
                      </div>
                    ) : (
                      <div style={{
                        width: '100%',
                        height: '200px',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                      }}>
                        <FileText size={48} color="rgba(255, 255, 255, 0.6)" />
                      </div>
                    )}
                    
                    {/* 博客内容 */}
                    <div style={{ padding: '1.5rem' }}>
                      <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: 'white',
                        marginBottom: '1rem',
                        lineHeight: '1.4'
                      }}>
                        {post.title}
                      </h3>
                      
                      <p style={{
                        color: 'rgba(255, 255, 255, 0.7)',
                        lineHeight: '1.6',
                        marginBottom: '1.5rem',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}>
                        {post.content}
                      </p>
                      
                      {/* 博客元信息 */}
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.875rem',
                        color: 'rgba(255, 255, 255, 0.6)'
                      }}>
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}>
                          <User size={16} />
                          <span>{post.author}</span>
                        </div>
                        
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}>
                          <Calendar size={16} />
                          <span>{post.publishDate}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* 加载更多按钮 */}
          <div style={{
            textAlign: 'center',
            marginTop: '2rem'
          }}>
            <Button variant="outline" size="lg" style={{
              border: '1px solid rgba(255, 255, 255, 0.3)',
              color: 'white',
              padding: '0.75rem 2rem',
              fontSize: '1rem'
            }}>
              <Eye size={20} />
              <span style={{ marginLeft: '0.5rem' }}>查看更多动态</span>
            </Button>
          </div>
        </div>
      </BackgroundGradientAnimation>
      <NavBarDemo />
    </div>
  );
}
