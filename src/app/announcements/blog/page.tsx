"use client"

import React, { useState, useRef } from "react";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { NavBarDemo } from "@/components/ui/navbar-demo";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Upload, Save, Eye, FileText, Send, Lock, User } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function BlogPublishPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [isPreview, setIsPreview] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishStatus, setPublishStatus] = useState<string>("");
  const [isAdmin, setIsAdmin] = useState(false); // 管理员权限状态
  const fileInputRef = useRef<HTMLInputElement>(null);

  // 检查管理员权限（这里可以根据实际需求修改）
  const checkAdminPermission = () => {
    // 这里可以添加实际的权限检查逻辑
    // 比如检查localStorage中的token、用户角色等
    // 暂时从localStorage读取，方便测试
    return localStorage.getItem('isAdmin') === 'true';
  };

  // 切换权限状态（仅用于测试，实际项目中应该移除）
  const toggleAdminPermission = () => {
    const newStatus = !isAdmin;
    setIsAdmin(newStatus);
    localStorage.setItem('isAdmin', newStatus.toString());
    setPublishStatus(newStatus ? '已切换到管理员模式' : '已切换到预览模式');
    setTimeout(() => setPublishStatus(""), 2000);
  };

  // 组件加载时检查权限
  React.useEffect(() => {
    setIsAdmin(checkAdminPermission());
  }, []);

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        // 显示上传状态
        setPublishStatus("正在上传图片...");
        
        // 创建FormData
        const formData = new FormData();
        formData.append('image', file);
        
        // 上传图片
        const response = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
        
        if (!response.ok) {
          throw new Error('图片上传失败');
        }
        
        const result = await response.json();
        
        // 设置图片预览和URL
        setSelectedImage(file);
        setImagePreview(result.url);
        setPublishStatus("图片上传成功！");
        setTimeout(() => setPublishStatus(""), 2000);
        
      } catch (error) {
        console.error('图片上传失败:', error);
        setPublishStatus("图片上传失败，请重试！");
        setTimeout(() => setPublishStatus(""), 3000);
      }
    }
  };

  const handleSave = () => {
    const markdownContent = `# ${title}

发布时间: ${new Date().toLocaleString('zh-CN')}

${content}

${selectedImage ? `![图片](${selectedImage.name})` : ''}
`;

    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '_')}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setPublishStatus("Markdown文件已下载！");
    setTimeout(() => setPublishStatus(""), 3000);
  };

  const handlePublish = async () => {
    if (!isAdmin) {
      setPublishStatus("权限不足，只有管理员才能发布博客！");
      setTimeout(() => setPublishStatus(""), 3000);
      return;
    }

    if (!title.trim() || !content.trim()) {
      setPublishStatus("请填写标题和内容！");
      setTimeout(() => setPublishStatus(""), 3000);
      return;
    }

    setIsPublishing(true);
    setPublishStatus("正在发布博客...");

    try {
      // 使用已上传的图片URL
      const imageUrl = imagePreview || "";

      const response = await fetch('/api/blogs/publish', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          content: content.trim(),
          image: imageUrl
        }),
      });

      if (!response.ok) {
        throw new Error('发布失败');
      }

      const result = await response.json();
      
      setPublishStatus("博客发布成功！");
      setTimeout(() => setPublishStatus(""), 3000);
      
      // 清空表单
      setTitle("");
      setContent("");
      setSelectedImage(null);
      setImagePreview("");
      
      // 可以选择跳转到新发布的博客页面
      // window.location.href = `/announcements/blog/${result.id}`;
      
    } catch (error) {
      console.error('发布博客失败:', error);
      setPublishStatus("发布失败，请重试！");
      setTimeout(() => setPublishStatus(""), 3000);
    } finally {
      setIsPublishing(false);
    }
  };

  const togglePreview = () => {
    setIsPreview(!isPreview);
  };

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
          {/* 头部导航 */}
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            marginBottom: '2rem',
            gap: '1rem'
          }}>
            <Link href="/announcements">
              <Button variant="ghost" size="sm" style={{ color: 'white' }}>
                <ArrowLeft size={20} />
                <span style={{ marginLeft: '0.5rem' }}>返回动态</span>
              </Button>
            </Link>
            <h1 style={{ 
              fontSize: '2.5rem', 
              fontWeight: 'bold', 
              color: 'white', 
              margin: 0
            }}>
              发布博客
            </h1>
            
            {/* 权限状态显示 */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              marginLeft: 'auto',
              padding: '0.5rem 1rem',
              backgroundColor: isAdmin ? 'rgba(34, 197, 94, 0.2)' : 'rgba(156, 163, 175, 0.2)',
              border: `1px solid ${isAdmin ? 'rgba(34, 197, 94, 0.5)' : 'rgba(156, 163, 175, 0.5)'}`,
              borderRadius: '0.5rem',
              color: 'white'
            }}>
              {isAdmin ? <User size={16} /> : <Lock size={16} />}
              <span style={{ fontSize: '0.875rem' }}>
                {isAdmin ? '管理员模式' : '预览模式'}
              </span>
              <Button
                onClick={toggleAdminPermission}
                size="sm"
                variant="ghost"
                style={{
                  color: 'white',
                  padding: '0.25rem',
                  marginLeft: '0.5rem'
                }}
                title="切换权限模式（仅用于测试）"
              >
                {isAdmin ? <Lock size={14} /> : <User size={14} />}
              </Button>
            </div>
          </div>

          {/* 权限提示 */}
          {!isAdmin && (
            <div style={{
              padding: '1rem',
              backgroundColor: 'rgba(156, 163, 175, 0.2)',
              border: '1px solid rgba(156, 163, 175, 0.5)',
              borderRadius: '0.5rem',
              color: 'white',
              marginBottom: '1rem',
              textAlign: 'center'
            }}>
              <Lock size={20} style={{ marginRight: '0.5rem', display: 'inline' }} />
              您当前处于预览模式，可以编辑和预览博客内容，但无法发布。
              如需发布权限，请联系管理员。
            </div>
          )}

          {/* 发布状态提示 */}
          {publishStatus && (
            <div style={{
              padding: '1rem',
              backgroundColor: publishStatus.includes('成功') ? 'rgba(34, 197, 94, 0.2)' : 'rgba(239, 68, 68, 0.2)',
              border: `1px solid ${publishStatus.includes('成功') ? 'rgba(34, 197, 94, 0.5)' : 'rgba(239, 68, 68, 0.5)'}`,
              borderRadius: '0.5rem',
              color: 'white',
              marginBottom: '1rem',
              textAlign: 'center'
            }}>
              {publishStatus}
            </div>
          )}

          {/* 主要内容区域 */}
          <div style={{
            maxWidth: '1200px',
            width: '100%',
            margin: '0 auto',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1rem',
            padding: '2rem',
            border: '1px solid rgba(255, 255, 255, 0.2)'
          }}>
            {/* 标题输入 */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{
                display: 'block',
                fontSize: '1.25rem',
                fontWeight: '600',
                color: 'white',
                marginBottom: '0.5rem'
              }}>
                博客标题
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="请输入博客标题..."
                style={{
                  width: '100%',
                  padding: '1rem',
                  fontSize: '1.125rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '0.5rem',
                  color: 'white',
                  outline: 'none'
                }}
              />
            </div>

            {/* 图片上传 */}
            <div style={{ marginBottom: '2rem' }}>
              <label style={{
                display: 'block',
                fontSize: '1.25rem',
                fontWeight: '600',
                color: 'white',
                marginBottom: '0.5rem'
              }}>
                封面图片
              </label>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap'
              }}>
                <Button
                  onClick={() => fileInputRef.current?.click()}
                  variant="outline"
                  style={{
                    border: '2px dashed rgba(255, 255, 255, 0.3)',
                    backgroundColor: 'transparent',
                    color: 'white',
                    padding: '1rem 2rem'
                  }}
                >
                  <Upload size={20} />
                  <span style={{ marginLeft: '0.5rem' }}>选择图片</span>
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
                {imagePreview && (
                  <div style={{
                    position: 'relative',
                    display: 'inline-block'
                  }}>
                    <img
                      src={imagePreview}
                      alt="预览"
                      style={{
                        width: '100px',
                        height: '100px',
                        objectFit: 'cover',
                        borderRadius: '0.5rem',
                        border: '2px solid rgba(255, 255, 255, 0.3)'
                      }}
                    />
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        setSelectedImage(null);
                        setImagePreview("");
                      }}
                      style={{
                        position: 'absolute',
                        top: '-0.5rem',
                        right: '-0.5rem',
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        padding: 0
                      }}
                    >
                      ×
                    </Button>
                  </div>
                )}
              </div>
            </div>

            {/* 内容编辑器 */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '0.5rem'
              }}>
                <label style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: 'white'
                }}>
                  博客内容
                </label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Button
                    onClick={togglePreview}
                    variant={isPreview ? "default" : "outline"}
                    size="sm"
                    style={{ color: isPreview ? 'white' : 'white' }}
                  >
                    <Eye size={16} />
                    <span style={{ marginLeft: '0.25rem' }}>
                      {isPreview ? '编辑' : '预览'}
                    </span>
                  </Button>
                </div>
              </div>
              
              {isPreview ? (
                <div style={{
                  width: '100%',
                  minHeight: '400px',
                  padding: '1rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '0.5rem',
                  color: 'white',
                  lineHeight: '1.6'
                }}>
                  <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{title || '博客标题'}</h1>
                  {imagePreview && (
                    <img
                      src={imagePreview}
                      alt="封面"
                      style={{
                        width: '100%',
                        maxHeight: '300px',
                        objectFit: 'cover',
                        borderRadius: '0.5rem',
                        marginBottom: '1rem'
                      }}
                    />
                  )}
                  <div style={{ 
                    whiteSpace: 'pre-wrap',
                    color: 'rgba(255, 255, 255, 0.9)'
                  }}>
                    <ReactMarkdown 
                      remarkPlugins={[remarkGfm]}
                      components={{
                        h1: ({children}) => <h1 style={{color: 'white', fontSize: '1.5rem', marginBottom: '0.5rem'}}>{children}</h1>,
                        h2: ({children}) => <h2 style={{color: 'white', fontSize: '1.25rem', marginBottom: '0.5rem'}}>{children}</h2>,
                        h3: ({children}) => <h3 style={{color: 'white', fontSize: '1.125rem', marginBottom: '0.5rem'}}>{children}</h3>,
                        p: ({children}) => <p style={{marginBottom: '0.5rem'}}>{children}</p>,
                        ul: ({children}) => <ul style={{marginBottom: '0.5rem', paddingLeft: '1.5rem'}}>{children}</ul>,
                        ol: ({children}) => <ol style={{marginBottom: '0.5rem', paddingLeft: '1.5rem'}}>{children}</ol>,
                        li: ({children}) => <li style={{marginBottom: '0.25rem'}}>{children}</li>,
                        strong: ({children}) => <strong style={{color: 'white'}}>{children}</strong>,
                        em: ({children}) => <em style={{color: 'rgba(255, 255, 255, 0.8)'}}>{children}</em>,
                        code: ({children}) => <code style={{backgroundColor: 'rgba(255, 255, 255, 0.1)', padding: '0.25rem 0.5rem', borderRadius: '0.25rem', fontFamily: 'monospace'}}>{children}</code>,
                        blockquote: ({children}) => <blockquote style={{borderLeft: '3px solid rgba(255, 255, 255, 0.3)', paddingLeft: '1rem', marginLeft: 0, fontStyle: 'italic'}}>{children}</blockquote>
                      }}
                    >
                      {content || '在这里输入博客内容...'}
                    </ReactMarkdown>
                  </div>
                </div>
              ) : (
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="在这里输入博客内容，支持Markdown格式...

## 标题示例
### 子标题示例

- 列表项1
- 列表项2

**粗体文本** *斜体文本*

\`代码示例\`

> 引用文本

[链接文本](URL)"
                  style={{
                    width: '100%',
                    minHeight: '400px',
                    padding: '1rem',
                    fontSize: '1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '0.5rem',
                    color: 'white',
                    outline: 'none',
                    resize: 'vertical',
                    fontFamily: 'monospace',
                    lineHeight: '1.6'
                  }}
                />
              )}
            </div>

            {/* 操作按钮 */}
            <div style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.2)',
              flexWrap: 'wrap'
            }}>
              <Button
                onClick={handleSave}
                size="lg"
                variant="outline"
                style={{
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                  backgroundColor: 'transparent',
                  color: 'white',
                  padding: '0.75rem 2rem',
                  fontSize: '1.125rem'
                }}
              >
                <Save size={20} />
                <span style={{ marginLeft: '0.5rem' }}>保存为Markdown</span>
              </Button>
              
              {isAdmin ? (
                <Button
                  onClick={handlePublish}
                  size="lg"
                  disabled={isPublishing}
                  style={{
                    backgroundColor: 'rgba(59, 130, 246, 0.8)',
                    color: 'white',
                    padding: '0.75rem 2rem',
                    fontSize: '1.125rem'
                  }}
                >
                  <Send size={20} />
                  <span style={{ marginLeft: '0.5rem' }}>
                    {isPublishing ? '发布中...' : '发布博客'}
                  </span>
                </Button>
              ) : (
                <Button
                  size="lg"
                  disabled
                  style={{
                    backgroundColor: 'rgba(156, 163, 175, 0.5)',
                    color: 'rgba(255, 255, 255, 0.6)',
                    padding: '0.75rem 2rem',
                    fontSize: '1.125rem',
                    cursor: 'not-allowed'
                  }}
                >
                  <Lock size={20} />
                  <span style={{ marginLeft: '0.5rem' }}>需要管理员权限</span>
                </Button>
              )}
            </div>

            {/* 使用说明 */}
            <div style={{
              marginTop: '2rem',
              padding: '1rem',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              borderRadius: '0.5rem',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}>
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: 'white',
                marginBottom: '0.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <FileText size={20} />
                {isAdmin ? '使用说明' : '预览模式说明'}
              </h3>
              <ul style={{
                color: 'rgba(255, 255, 255, 0.8)',
                lineHeight: '1.6',
                margin: 0,
                paddingLeft: '1.5rem'
              }}>
                <li>填写博客标题和内容</li>
                <li>可选择上传封面图片</li>
                <li>点击预览按钮查看Markdown渲染效果</li>
                <li>点击保存按钮下载Markdown文件</li>
                <li>点击发布按钮直接发布博客</li>
                <li>支持完整的Markdown语法，包括标题、列表、粗体、斜体、代码等</li>
              </ul>
            </div>
          </div>
        </div>
      </BackgroundGradientAnimation>
      <NavBarDemo />
    </div>
  );
} 