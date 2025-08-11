"use client";

import {
  BellIcon,
  CalendarIcon,
  FileTextIcon,
  GlobeIcon,
  InputIcon,
} from "@radix-ui/react-icons";

import { BentoCard, BentoGrid } from "@/components/ui/bento-grid";

const features = [
  {
    Icon: FileTextIcon,
    name: "保存你的文件",
    description: "我们会在你输入时自动保存你的文件。",
    href: "/",
    cta: "了解更多",
    background: <img src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=400&fit=crop" className="absolute -right-20 -top-20 opacity-60" />,
    className: "lg:row-start-1 lg:row-end-4 lg:col-start-2 lg:col-end-3",
  },
  {
    Icon: InputIcon,
    name: "全文搜索",
    description: "在一个地方搜索你所有的文件。",
    href: "/",
    cta: "了解更多",
    background: <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=400&fit=crop" className="absolute -right-20 -top-20 opacity-60" />,
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3",
  },
  {
    Icon: GlobeIcon,
    name: "多语言支持",
    description: "支持100多种语言，并且还在不断增加。",
    href: "/",
    cta: "了解更多",
    background: <img src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=400&fit=crop" className="absolute -right-20 -top-20 opacity-60" />,
    className: "lg:col-start-1 lg:col-end-2 lg:row-start-3 lg:row-end-4",
  },
  {
    Icon: CalendarIcon,
    name: "日历功能",
    description: "使用日历来按日期过滤你的文件。",
    href: "/",
    cta: "了解更多",
    background: <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=400&fit=crop" className="absolute -right-20 -top-20 opacity-60" />,
    className: "lg:col-start-3 lg:col-end-3 lg:row-start-1 lg:row-end-2",
  },
  {
    Icon: BellIcon,
    name: "通知系统",
    description: "当有人分享文件或在评论中提及你时获得通知。",
    href: "/",
    cta: "了解更多",
    background: <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop" className="absolute -right-20 -top-20 opacity-60" />,
    className: "lg:col-start-3 lg:col-end-3 lg:row-start-2 lg:row-end-4",
  },
];

function BentoDemo() {
  return (
    <div style={{
      width: '100%',
      maxWidth: '80rem',
      margin: '0 auto',
      padding: '4rem 1rem'
    }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '3rem',
        marginTop: '2rem'
      }}>
        <h2 style={{
          fontSize: '2.25rem',
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '1rem'
        }}>功能特色</h2>
        <p style={{
          fontSize: '1.25rem',
          color: '#d1d5db'
        }}>探索我们强大的功能特性</p>
      </div>
      <BentoGrid className="lg:grid-rows-3">
        {features.map((feature) => (
          <BentoCard key={feature.name} {...feature} />
        ))}
      </BentoGrid>
    </div>
  );
}

export { BentoDemo }; 