import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const { title, content, image } = await request.json();

    if (!title || !content) {
      return NextResponse.json(
        { error: '标题和内容不能为空' },
        { status: 400 }
      );
    }

    const blogsDir = path.join(process.cwd(), 'public', 'blogs');
    
    // 确保博客目录存在
    if (!fs.existsSync(blogsDir)) {
      fs.mkdirSync(blogsDir, { recursive: true });
    }

    // 生成文件名（使用时间戳避免重复）
    const timestamp = Date.now();
    const safeTitle = title.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]/g, '_');
    const filename = `${timestamp}-${safeTitle}.md`;

    // 生成Markdown内容
    const markdownContent = `# ${title}

发布时间: ${new Date().toLocaleString('zh-CN')}

${content}

${image ? `![封面图片](${image})` : ''}
`;

    // 写入文件
    const filePath = path.join(blogsDir, filename);
    fs.writeFileSync(filePath, markdownContent, 'utf-8');

    // 返回成功响应
    return NextResponse.json({
      success: true,
      message: '博客发布成功',
      filename,
      id: filename.replace('.md', ''),
      title,
      publishDate: new Date().toLocaleString('zh-CN')
    });

  } catch (error) {
    console.error('Error publishing blog:', error);
    return NextResponse.json(
      { error: '发布博客失败' },
      { status: 500 }
    );
  }
} 