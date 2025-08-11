'use client';

import React from "react";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { NavBarDemo } from "@/components/ui/navbar-demo";

export default function ContestsPage() {
  return (
    <div style={{ width: '100%', height: '100vh', overflow: 'auto' }}>
      <BackgroundGradientAnimation>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'center', 
          width: '100%', 
          minHeight: '100vh',
          position: 'relative',
          zIndex: 50,
          padding: '2rem 0'
        }}>
          <h1 style={{ 
            fontSize: '4rem', 
            fontWeight: 'bold', 
            color: 'white', 
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            比赛信息
          </h1>
          <p style={{ 
            fontSize: '1.5rem', 
            color: 'rgba(255, 255, 255, 0.8)', 
            textAlign: 'center',
            maxWidth: '600px'
          }}>
            这里是ACM实验室的比赛信息页面
          </p>
        </div>
      </BackgroundGradientAnimation>
      <NavBarDemo />
    </div>
  );
}
