import { Home, Users, Trophy, BookOpen, MessageSquare } from 'lucide-react'
import { NavBar } from "@/components/ui/tubelight-navbar"

export function NavBarDemo() {
  const navItems = [
    { name: '首页', url: '/', iconName: 'Home' },
    { name: '团队', url: '/members', iconName: 'Users' },
    { name: '比赛', url: '/contests', iconName: 'Trophy' },
    { name: '学习', url: '/learning', iconName: 'BookOpen' },
    { name: '动态', url: '/announcements', iconName: 'MessageSquare' }
  ]

  return <NavBar items={navItems} />
} 