import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { studentId, phone, email } = body;

    // 验证必填字段
    if (!studentId || !phone || !email) {
      return NextResponse.json(
        { error: '请填写所有必填字段' },
        { status: 400 }
      );
    }

    // 验证学号格式（8位数字）
    if (!/^\d{8}$/.test(studentId)) {
      return NextResponse.json(
        { error: '学号必须是8位数字' },
        { status: 400 }
      );
    }

    // 验证手机号格式（11位数字）
    if (!/^\d{11}$/.test(phone)) {
      return NextResponse.json(
        { error: '手机号必须是11位数字' },
        { status: 400 }
      );
    }

    // 验证邮箱格式
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: '邮箱格式不正确' },
        { status: 400 }
      );
    }

    // 检查是否已经报名
    const existingRegistration = await prisma.contestRegistration.findFirst({
      where: { studentId }
    });

    if (existingRegistration) {
      return NextResponse.json(
        { error: '该学号已经报名,请勿重复报名' },
        { status: 400 }
      );
    }

    // 创建报名记录
    const registration = await prisma.contestRegistration.create({
      data: {
        studentId,
        phone,
        email
      }
    });

    console.log('Registration created:', registration);

    return NextResponse.json({
      message: '报名成功',
      registration
    });

  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: '服务器内部错误' },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const registrations = await prisma.contestRegistration.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({
      registrations
    });

  } catch (error) {
    console.error('Get registrations error:', error);
    return NextResponse.json(
      { error: '获取数据失败' },
      { status: 500 }
    );
  }
} 