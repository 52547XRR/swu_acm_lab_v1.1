import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const blogId = params.id;
    const blogsDir = path.join(process.cwd(), 'public', 'blogs');
    
    // 检查博客目录是否存在
    if (!fs.existsSync(blogsDir)) {
      return NextResponse.json(
        { error: '博客目录不存在' },
        { status: 404 }
      );
    }

    // 读取博客目录中的Markdown文件
    const files = fs.readdirSync(blogsDir);
    const markdownFiles = files.filter(file => file.endsWith('.md') && file !== 'README.md');
    
    // 查找匹配的博客文件
    let targetFile = '';
    for (const file of markdownFiles) {
      if (file.startsWith(blogId) || file.replace('.md', '') === blogId) {
        targetFile = file;
        break;
      }
    }
    
    if (!targetFile) {
      return NextResponse.json(
        { error: '博客不存在' },
        { status: 404 }
      );
    }

    // 读取博客文件内容
    const filePath = path.join(blogsDir, targetFile);
    const content = fs.readFileSync(filePath, 'utf-8');
    
    // 解析Markdown内容，提取标题和发布时间
    const titleMatch = content.match(/^#\s+(.+)$/m);
    const dateMatch = content.match(/发布时间:\s*(.+)$/m);
    
    // 提取图片链接
    const imageMatch = content.match(/!\[.*?\]\((.+?)\)/);
    
    const blogPost = {
      id: targetFile.replace('.md', ''),
      title: titleMatch ? titleMatch[1] : targetFile.replace('.md', ''),
      content: content,
      publishDate: dateMatch ? dateMatch[1] : '未知时间',
      author: 'ACM团队', // 默认作者
      image: imageMatch ? imageMatch[1] : undefined,
      filename: targetFile
    };

    return NextResponse.json(blogPost);
  } catch (error) {
    console.error('Error reading blog:', error);
    return NextResponse.json(
      { error: '读取博客失败' },
      { status: 500 }
    );
  }
} 