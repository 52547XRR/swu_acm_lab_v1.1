'use client';

import React from "react";
import { BackgroundGradientAnimation } from "@/components/ui/background-gradient-animation";
import { NavBarDemo } from "@/components/ui/navbar-demo";
import { ContestRegistrationSimple } from "@/components/ui/contest-registration-simple";

export default function TestSimplePage() {
  return (
    <div style={{ width: '100%', height: '100vh', overflow: 'auto' }}>
      <BackgroundGradientAnimation>
        <div style={{ 
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'flex-start', 
          width: '100%', 
          minHeight: '100vh',
          position: 'relative',
          zIndex: 50,
          padding: '2rem 0'
        }}>
          <ContestRegistrationSimple />
        </div>
      </BackgroundGradientAnimation>
      <NavBarDemo />
    </div>
  );
} 