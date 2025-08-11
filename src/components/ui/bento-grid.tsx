"use client";

import React, { ReactNode } from "react";
import { ArrowRightIcon } from "@radix-ui/react-icons";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const BentoGrid = ({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) => {
  return (
    <div
      style={{
        display: 'grid',
        width: '100%',
        gridAutoRows: '22rem',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1rem'
      }}
      className={className}
    >
      {children}
    </div>
  );
};

const BentoCard = ({
  name,
  className,
  background,
  Icon,
  description,
  href,
  cta,
}: {
  name: string;
  className: string;
  background: ReactNode;
  Icon: any;
  description: string;
  href: string;
  cta: string;
}) => {
  const [isHovered, setIsHovered] = React.useState(false);
  
  return (
    <div
      key={name}
      style={{
        position: 'relative',
        gridColumn: 'span 3',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        borderRadius: '0.75rem',
        backgroundColor: 'white',
        boxShadow: '0 0 0 1px rgba(0,0,0,.03),0 2px 4px rgba(0,0,0,.05),0 12px 24px rgba(0,0,0,.05)',
        transform: 'translateZ(0)',
        cursor: 'pointer'
      }}
      className={className}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
    <div>{background}</div>
    <div style={{
      pointerEvents: 'none',
      zIndex: 10,
      display: 'flex',
      flexDirection: 'column',
      gap: '0.25rem',
      padding: '1.5rem',
      transform: 'translateZ(0)',
      transition: 'all 0.3s ease'
    }}>
      <Icon style={{
        height: '3rem',
        width: '3rem',
        transformOrigin: 'left',
        transform: 'translateZ(0)',
        color: '#374151',
        transition: 'all 0.3s ease-in-out'
      }} />
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: '600',
        color: '#374151'
      }}>
        {name}
      </h3>
      <p style={{
        maxWidth: '32rem',
        color: '#9ca3af'
      }}>{description}</p>
    </div>

    <div style={{
      pointerEvents: 'none',
      position: 'absolute',
      bottom: 0,
      display: 'flex',
      width: '100%',
      transform: 'translateY(2.5rem)',
      flexDirection: 'row',
      alignItems: 'center',
      padding: '1rem',
      opacity: 0,
      transition: 'all 0.3s ease'
    }}>
      <Button variant="ghost" asChild size="sm" style={{ pointerEvents: 'auto' }}>
        <a href={href}>
          {cta}
          <ArrowRightIcon style={{ marginLeft: '0.5rem', height: '1rem', width: '1rem' }} />
        </a>
      </Button>
    </div>
    <div style={{
      pointerEvents: 'none',
      position: 'absolute',
      inset: 0,
      transform: 'translateZ(0)',
      transition: 'all 0.3s ease',
      backgroundColor: 'rgba(0,0,0,0.03)'
    }} />
  </div>
    );
  };

export { BentoCard, BentoGrid }; 