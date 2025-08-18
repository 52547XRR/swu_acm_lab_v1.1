import React, { useState, useEffect, useMemo, useRef } from "react";
import { useTransition, a } from "@react-spring/web";
import { cn } from "@/lib/utils";

interface TeamMember {
  id: string | number;
  height: number;
  image: string;
  name: string;
  role: string;
  description: string;
}

interface GridItem extends TeamMember {
  x: number;
  y: number;
  width: number;
  height: number;
}

interface MasonryProps {
  data: TeamMember[];
}

function Masonry({ data }: MasonryProps) {
  const [columns, setColumns] = useState<number>(2);

  useEffect(() => {
    const updateColumns = () => {
      if (window.matchMedia("(min-width: 1500px)").matches) {
        setColumns(5);
      } else if (window.matchMedia("(min-width: 1000px)").matches) {
        setColumns(4);
      } else if (window.matchMedia("(min-width: 600px)").matches) {
        setColumns(3);
      } else {
        setColumns(1);
      }
    };

    updateColumns();
    window.addEventListener("resize", updateColumns);
    return () => window.removeEventListener("resize", updateColumns);
  }, []);

  const ref = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(0);

  useEffect(() => {
    const handleResize = () => {
      if (ref.current) {
        setContainerWidth(ref.current.offsetWidth);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const [columnHeights, gridItems] = useMemo<[number[], GridItem[]]>(() => {
    if (containerWidth === 0) return [[], []];
    
    const currentColumnHeights = new Array(columns).fill(0);
    const calculatedGridItems: GridItem[] = [];

    data.forEach((item) => {
      const targetColumnIndex = currentColumnHeights.indexOf(
        Math.min(...currentColumnHeights)
      );

      const itemCalculatedWidth = containerWidth / columns;
      const itemCalculatedHeight = item.height;

      const x = itemCalculatedWidth * targetColumnIndex;
      const y = currentColumnHeights[targetColumnIndex];

      currentColumnHeights[targetColumnIndex] += itemCalculatedHeight;

      calculatedGridItems.push({
        ...item,
        x,
        y,
        width: itemCalculatedWidth,
        height: itemCalculatedHeight,
      });
    });

    return [currentColumnHeights, calculatedGridItems];
  }, [columns, data, containerWidth]);

  // 始终调用useTransition hook，确保hooks调用数量一致
  const transitions = useTransition<
    GridItem,
    { x: number; y: number; width: number; height: number; opacity: number }
  >(gridItems, {
    keys: (item) => item.id,
    from: ({ x, y, width, height }) => ({ x, y, width, height, opacity: 0 }),
    enter: ({ x, y, width, height }) => ({ x, y, width, height, opacity: 1 }),
    update: ({ x, y, width, height }) => ({ x, y, width, height }),
    leave: { height: 0, opacity: 0 },
    config: { mass: 5, tension: 500, friction: 100 },
    trail: 25,
  });

  // 渲染逻辑
  if (containerWidth === 0) {
    return (
      <div ref={ref} className="w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {data.map((item) => (
            <div
              key={item.id}
              className="bg-white/10 backdrop-blur-sm rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
              style={{ height: item.height }}
            >
              <div
                className="w-full h-full bg-cover bg-center relative"
                style={{
                  backgroundImage: `url(${item.image})`,
                }}
              >
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
                  <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-200 mb-1">{item.role}</p>
                  <p className="text-xs text-gray-300">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className={cn("relative w-full")}
      style={{ height: Math.max(...columnHeights) || 0 }}
    >
      {transitions((style, item) => (
        <a.div
          key={item.id}
          style={style}
          className="absolute p-[15px] [will-change:transform,width,height,opacity]"
        >
          <div
            className="relative w-full h-full overflow-hidden rounded-lg shadow-lg transition duration-300 ease hover:scale-105 bg-white/10 backdrop-blur-sm"
            style={{
              backgroundImage: `url(${item.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4 text-white">
              <h3 className="font-bold text-lg mb-1">{item.name}</h3>
              <p className="text-sm text-gray-200 mb-1">{item.role}</p>
              <p className="text-xs text-gray-300">{item.description}</p>
            </div>
          </div>
        </a.div>
      ))}
    </div>
  );
}

export const Component = Masonry; 