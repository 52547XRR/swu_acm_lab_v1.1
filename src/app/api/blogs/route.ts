import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const blogsDir = path.join(process.cwd(), 'public', 'blogs');
    
    // 检查博客目录是否存在
    if (!fs.existsSync(blogsDir)) {
      return NextResponse.json({ blogs: [] });
    }

    // 读取博客目录中的Markdown文件
    const files = fs.readdirSync(blogsDir);
    const markdownFiles = files.filter(file => file.endsWith('.md') && file !== 'README.md');
    
    const blogs = markdownFiles.map(file => {
      const filePath = path.join(blogsDir, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      
      // 简单的Markdown解析，提取标题和发布时间
      const titleMatch = content.match(/^#\s+(.+)$/m);
      const dateMatch = content.match(/发布时间:\s*(.+)$/m);
      
      return {
        id: file.replace('.md', ''),
        title: titleMatch ? titleMatch[1] : file.replace('.md', ''),
        content: content.substring(0, 200) + '...', // 截取前200个字符作为摘要
        publishDate: dateMatch ? dateMatch[1] : '未知时间',
        author: 'ACM团队', // 默认作者
        filename: file
      };
    });

    return NextResponse.json({ blogs });
  } catch (error) {
    console.error('Error reading blogs:', error);
    return NextResponse.json({ error: 'Failed to read blogs' }, { status: 500 });
  }
} 