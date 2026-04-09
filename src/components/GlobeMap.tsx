import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import * as topojson from 'topojson-client';
import { motion, AnimatePresence } from 'motion/react';
import { Bird, MigrationNode } from '../types';
import { BIRDS, MIGRATION_NODES } from '../constants';
import { cn } from '../lib/utils';
import { Info, X, Navigation, Wind, Zap, Map as MapIcon, Globe as GlobeIcon, ChevronLeft, ChevronRight } from 'lucide-react';

interface GlobeMapProps {
  adoptedBird: Bird | null;
  onSelectBird?: (bird: Bird) => void;
  onSelectNode?: (node: MigrationNode) => void;
}

const GlobeMap: React.FC<GlobeMapProps> = ({ adoptedBird, onSelectBird, onSelectNode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [rotation, setRotation] = useState<[number, number]>([0, -30]);
  const [scale, setScale] = useState(Math.min(window.innerWidth, window.innerHeight) * 0.5);
  const [selectedBird, setSelectedBird] = useState<Bird | null>(null);
  const [flashingBirdId, setFlashingBirdId] = useState<string | null>(null);
  const [flashPhase, setFlashPhase] = useState(0);
  const [selectedNode, setSelectedNode] = useState<MigrationNode | null>(null);
  const [hoveredBird, setHoveredBird] = useState<Bird | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragMoved, setDragMoved] = useState(false);
  const [lastMousePos, setLastMousePos] = useState<{ x: number, y: number } | null>(null);
  const [worldData, setWorldData] = useState<any>(null);
  const [dashOffset, setDashOffset] = useState(0);
  const [dimensions, setDimensions] = useState({ width: window.innerWidth, height: window.innerHeight });
  const nodePositionsRef = useRef<{ id: string, x: number, y: number, visible: boolean }[]>([]);
  const routePathsRef = useRef<{ id: string, path: any, bird: Bird }[]>([]);
  const lastInteractionTime = useRef(Date.now());
  const isDraggingRef = useRef(false);

  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  // Global mouse up to fix dragging bug
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      setIsDragging(false);
      isDraggingRef.current = false;
    };
    window.addEventListener('mouseup', handleGlobalMouseUp);
    window.addEventListener('touchend', handleGlobalMouseUp);
    return () => {
      window.removeEventListener('mouseup', handleGlobalMouseUp);
      window.removeEventListener('touchend', handleGlobalMouseUp);
    };
  }, []);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Fetch World Data
  useEffect(() => {
    fetch('https://unpkg.com/world-atlas@2.0.2/countries-110m.json')
      .then(res => res.json())
      .then(data => {
        const countries = topojson.feature(data, data.objects.countries);
        setWorldData(countries);
      })
      .catch(err => console.error("Failed to load world data:", err));
  }, []);

  // Animation Loop for Routes
  useEffect(() => {
    let frameId: number;
    const animate = () => {
      setDashOffset(prev => (prev - 0.5) % 40);
      setFlashPhase(prev => (prev + 0.1) % (Math.PI * 2));
      
      // Auto-rotation after 10 seconds of inactivity
      if (!isDraggingRef.current && Date.now() - lastInteractionTime.current > 10000) {
        setRotation(prev => [prev[0] + 0.1, prev[1]]);
      }
      
      frameId = requestAnimationFrame(animate);
    };
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, []);

  // Space Background Stars
  const stars = useMemo(() => {
    return Array.from({ length: 200 }).map(() => ({
      x: Math.random() * 2000 - 1000,
      y: Math.random() * 2000 - 1000,
      size: Math.random() * 2,
      opacity: Math.random()
    }));
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    const { width, height } = dimensions;
    canvas.width = width;
    canvas.height = height;

    const projection = d3.geoOrthographic()
      .scale(scale)
      .translate([width / 2, height / 2])
      .rotate([rotation[0], rotation[1]]);

    const path = d3.geoPath(projection, context);

    const render = () => {
      context.clearRect(0, 0, width, height);

      // Draw Space Background (Stars)
      context.fillStyle = '#000000';
      context.fillRect(0, 0, width, height);
      
      stars.forEach(star => {
        context.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        context.beginPath();
        context.arc(width / 2 + star.x, height / 2 + star.y, star.size, 0, 2 * Math.PI);
        context.fill();
      });

      // Draw Atmosphere Glow
      const gradient = context.createRadialGradient(
        width / 2, height / 2, scale,
        width / 2, height / 2, scale * 1.2
      );
      gradient.addColorStop(0, 'rgba(44, 116, 179, 0.2)');
      gradient.addColorStop(1, 'rgba(44, 116, 179, 0)');
      context.fillStyle = gradient;
      context.beginPath();
      context.arc(width / 2, height / 2, scale * 1.2, 0, 2 * Math.PI);
      context.fill();

      // Draw Sphere (Water)
      context.beginPath();
      path({ type: 'Sphere' });
      context.fillStyle = '#050a14';
      context.fill();
      
      // Draw Landmasses
      if (worldData) {
        context.beginPath();
        path(worldData);
        context.fillStyle = '#0a1a2f';
        context.fill();
        context.strokeStyle = 'rgba(44, 116, 179, 0.2)';
        context.lineWidth = 0.5;
        context.stroke();
      }

      context.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      context.stroke();

      // Draw Graticule
      const graticule = d3.geoGraticule();
      // Draw Graticule (Lat/Lng lines)
      context.beginPath();
      path(d3.geoGraticule()());
      context.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      context.lineWidth = 0.5;
      context.stroke();

      // Draw Key Cities/Habitats
      const keyPlaces = [
        { name: '北京', lat: 39.9, lng: 116.4 },
        { name: '纽约', lat: 40.7, lng: -74.0 },
        { name: '伦敦', lat: 51.5, lng: -0.1 },
        { name: '悉尼', lat: -33.8, lng: 151.2 },
        { name: '内罗毕', lat: -1.3, lng: 36.8 },
        { name: '雅库茨克', lat: 62.0, lng: 129.7 },
        { name: '盐城湿地', lat: 33.5, lng: 120.5 },
        { name: '鄱阳湖', lat: 29.0, lng: 116.0 },
        { name: '纳库鲁湖', lat: -0.3, lng: 36.0 }
      ];

      keyPlaces.forEach(place => {
        const projected = projection([place.lng, place.lat]);
        if (projected) {
          const gdistance = d3.geoDistance([place.lng, place.lat], [-rotation[0], -rotation[1]]);
          if (gdistance < Math.PI / 2) {
            context.beginPath();
            context.arc(projected[0], projected[1], 1, 0, 2 * Math.PI);
            context.fillStyle = 'rgba(255, 255, 255, 0.3)';
            context.fill();
            
            if (scale > 500) {
              context.fillStyle = 'rgba(255, 255, 255, 0.2)';
              context.font = '8px Inter';
              context.textAlign = 'left';
              context.fillText(place.name, projected[0] + 4, projected[1] + 2);
            }
          }
        }
      });

      // Draw Migration Routes
      const newRoutePaths: { id: string, path: any, bird: Bird }[] = [];
      const BIRD_COLORS = ['#38bdf8', '#fbbf24', '#a78bfa', '#34d399', '#f472b6'];

      BIRDS.forEach((bird, idx) => {
        if (!bird.routePoints || bird.routePoints.length < 2) return;

        const isFlashing = flashingBirdId === bird.id;
        const isSelected = selectedBird?.id === bird.id;
        const isAdopted = adoptedBird?.id === bird.id;
        const isHighlighted = isSelected || isAdopted || isFlashing;
        const birdColor = BIRD_COLORS[idx % BIRD_COLORS.length];

        const splitIdx = Math.floor((bird.progress / 100) * (bird.routePoints.length - 1));
        const completedPoints = bird.routePoints.slice(0, splitIdx + 1);
        const incompletePoints = bird.routePoints.slice(splitIdx);

        // 1. Draw Incomplete Route (Dashed)
        if (incompletePoints.length >= 2) {
          context.beginPath();
          path({ type: 'LineString', coordinates: incompletePoints });
          context.strokeStyle = isHighlighted ? birdColor : 'rgba(255, 255, 255, 0.1)';
          context.lineWidth = 1;
          context.setLineDash([4, 4]);
          context.globalAlpha = isHighlighted ? 0.5 : 0.2;
          context.stroke();
          context.globalAlpha = 1.0;
          context.setLineDash([]);
        }

        // 2. Draw Completed Route (Dynamic Dashed / Marching Ants)
        if (completedPoints.length >= 2) {
          context.beginPath();
          path({ type: 'LineString', coordinates: completedPoints });
          
          if (isFlashing) {
            const flashIntensity = (Math.sin(flashPhase) + 1) / 2; // 0 to 1
            context.strokeStyle = `rgba(234, 179, 8, ${0.5 + flashIntensity * 0.5})`; // Golden flash
            context.lineWidth = 4;
            context.setLineDash([4, 8]);
            context.lineDashOffset = -dashOffset * 3;
          } else if (isHighlighted) {
            context.strokeStyle = birdColor;
            context.lineWidth = 3;
            context.setLineDash([4, 8]);
            context.lineDashOffset = -dashOffset * 2;
            context.shadowBlur = 10;
            context.shadowColor = birdColor;
          } else {
            context.strokeStyle = birdColor;
            context.lineWidth = 1.5;
            context.setLineDash([4, 8]);
            context.lineDashOffset = -dashOffset;
            context.globalAlpha = 0.4;
          }
          
          context.stroke();
          context.shadowBlur = 0;
          context.globalAlpha = 1.0;
          context.setLineDash([]);
        }

        newRoutePaths.push({ id: bird.id, path: { type: 'LineString', coordinates: bird.routePoints }, bird });

        // Draw Bird Position on Route (Particle)
        const progressIdx = Math.floor((bird.progress / 100) * (bird.routePoints.length - 1));
        const currentPos = bird.routePoints[progressIdx];
        if (currentPos) {
          const projected = projection(currentPos as [number, number]);
          if (projected) {
            // Check if point is on the visible side of the globe
            const gdistance = d3.geoDistance(currentPos as [number, number], [-rotation[0], -rotation[1]]);
            if (gdistance < Math.PI / 2) {
              context.beginPath();
              context.arc(projected[0], projected[1], isHighlighted ? 4 : 2, 0, 2 * Math.PI);
              context.fillStyle = isFlashing ? '#EAB308' : (isAdopted ? '#2C74B3' : (isSelected ? '#FFFFFF' : 'rgba(255, 255, 255, 0.3)'));
              if (isHighlighted) {
                context.shadowBlur = 10;
                context.shadowColor = context.fillStyle;
              }
              context.fill();
              context.shadowBlur = 0;
              if (isHighlighted) {
                context.strokeStyle = '#FFFFFF';
                context.lineWidth = 1;
                context.stroke();
                
                // Label for selected bird
                if (isSelected || isFlashing) {
                  context.font = 'bold 10px Inter';
                  context.textAlign = 'center';
                  context.lineWidth = 3;
                  context.strokeStyle = 'rgba(0, 0, 0, 0.8)';
                  context.strokeText(bird.name, projected[0], projected[1] - 12);
                  context.fillStyle = 'white';
                  context.fillText(bird.name, projected[0], projected[1] - 12);
                }
              }
            }
          }
        }
      });
      routePathsRef.current = newRoutePaths;

      // Draw Nodes
      const newNodePositions: { id: string, x: number, y: number, visible: boolean }[] = [];
      MIGRATION_NODES.forEach(node => {
        const projected = projection([node.lng, node.lat]);
        if (projected) {
          const gdistance = d3.geoDistance([node.lng, node.lat], [-rotation[0], -rotation[1]]);
          const isVisible = gdistance < Math.PI / 2;
          
          newNodePositions.push({
            id: node.id,
            x: projected[0],
            y: projected[1],
            visible: isVisible
          });

          if (isVisible) {
            context.beginPath();
            context.arc(projected[0], projected[1], 4, 0, 2 * Math.PI);
            context.fillStyle = node.type === 'breeding' ? '#FFFFFF' : 
                               node.type === 'stopover' ? '#2C74B3' : '#1A374D';
            context.fill();
            
            // Glow for nodes
            context.shadowBlur = 10;
            context.shadowColor = context.fillStyle as string;
            context.strokeStyle = 'rgba(255, 255, 255, 0.8)';
            context.lineWidth = 1;
            context.stroke();
            context.shadowBlur = 0;

            // Label for nodes if zoomed in enough
            if (scale > 400) {
              context.font = '10px Inter';
              context.textAlign = 'center';
              context.lineWidth = 3;
              context.strokeStyle = 'rgba(0, 0, 0, 0.8)';
              context.strokeText(node.name, projected[0], projected[1] - 10);
              context.fillStyle = 'white';
              context.fillText(node.name, projected[0], projected[1] - 10);
            }
          }
        }
      });
      nodePositionsRef.current = newNodePositions;
    };

    render();
  }, [rotation, scale, selectedBird, hoveredBird, adoptedBird, stars, worldData, dashOffset, dimensions, flashPhase, flashingBirdId]);

  const handleMouseDown = (e: React.MouseEvent) => {
    lastInteractionTime.current = Date.now();
    setIsDragging(true);
    setDragMoved(false);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    lastInteractionTime.current = Date.now();
    if (!isDragging || !lastMousePos) return;

    const dx = e.clientX - lastMousePos.x;
    const dy = e.clientY - lastMousePos.y;

    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
      setDragMoved(true);
    }

    setRotation([
      rotation[0] + dx * 0.5,
      rotation[1] - dy * 0.5
    ]);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    lastInteractionTime.current = Date.now();
    if (!dragMoved && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Check if a node was clicked
      const clickedNodePos = nodePositionsRef.current.find(pos => {
        if (!pos.visible) return false;
        const dist = Math.sqrt(Math.pow(pos.x - mouseX, 2) + Math.pow(pos.y - mouseY, 2));
        return dist < 15; // Click radius
      });

      if (clickedNodePos) {
        const node = MIGRATION_NODES.find(n => n.id === clickedNodePos.id);
        if (node) {
          if (selectedNode?.id === node.id) {
            onSelectNode?.(node);
          } else {
            setSelectedNode(node);
          }
          setSelectedBird(null);
          return;
        }
      }

      // Check if a route was clicked
      const width = canvasRef.current.width;
      const height = canvasRef.current.height;
      const currentProjection = d3.geoOrthographic()
        .scale(scale)
        .translate([width / 2, height / 2])
        .rotate([rotation[0], rotation[1]]);

      let closestBird: Bird | null = null;
      let minDistance = 15;

      routePathsRef.current.forEach(({ bird }) => {
        if (!bird.routePoints) return;
        bird.routePoints.forEach(pt => {
          const projected = currentProjection(pt as [number, number]);
          if (projected) {
            const gdistance = d3.geoDistance(pt as [number, number], [-rotation[0], -rotation[1]]);
            if (gdistance < Math.PI / 2) {
              const dist = Math.sqrt(Math.pow(projected[0] - mouseX, 2) + Math.pow(projected[1] - mouseY, 2));
              if (dist < minDistance) {
                minDistance = dist;
                closestBird = bird;
              }
            }
          }
        });
      });

      if (closestBird) {
        setFlashingBirdId(null);
        if (selectedBird?.id === closestBird.id) {
          onSelectBird?.(closestBird);
        } else {
          setSelectedBird(closestBird);
        }
        setSelectedNode(null);
        // Rotate globe to the bird's current position
        const progressIndex = Math.floor((closestBird.progress / 100) * (closestBird.routePoints!.length - 1));
        const currentPos = closestBird.routePoints![progressIndex];
        setRotation([-currentPos[0], -currentPos[1]]);
        return;
      }
    }
    setIsDragging(false);
    setLastMousePos(null);
  };

  const handleWheel = (e: React.WheelEvent) => {
    lastInteractionTime.current = Date.now();
    setScale(prev => Math.max(150, Math.min(800, prev - e.deltaY * 0.5)));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    lastInteractionTime.current = Date.now();
    setIsDragging(true);
    setDragMoved(false);
    setLastMousePos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    lastInteractionTime.current = Date.now();
    if (!isDragging || !lastMousePos) return;
    const dx = e.touches[0].clientX - lastMousePos.x;
    const dy = e.touches[0].clientY - lastMousePos.y;
    if (Math.abs(dx) > 2 || Math.abs(dy) > 2) setDragMoved(true);
    setRotation([rotation[0] + dx * 0.5, rotation[1] - dy * 0.5]);
    setLastMousePos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
  };

  const handleTouchEnd = () => {
    lastInteractionTime.current = Date.now();
    setIsDragging(false);
    setLastMousePos(null);
  };

  return (
    <div className="w-full h-full relative bg-black overflow-hidden">
      <canvas
        ref={canvasRef}
        width={window.innerWidth}
        height={window.innerHeight}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="cursor-grab active:cursor-grabbing"
      />

      {/* Selected Node Info Card */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 glass-card rounded-[40px] border-white/10 z-50 overflow-hidden shadow-2xl flex flex-col md:flex-row max-w-lg mx-auto"
          >
            <div className="relative h-48 md:h-auto md:w-1/2">
              <div className="flex h-full">
                {selectedNode.images.map((img, idx) => (
                  <img 
                    key={idx} 
                    src={img} 
                    className={cn(
                      "h-full object-cover",
                      selectedNode.images.length === 1 ? "w-full" : "w-1/2"
                    )}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                    }}
                  />
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-pure-black via-transparent to-transparent"></div>
              <div className="absolute top-4 left-4">
                <span className={cn(
                  "px-3 py-1 rounded-full text-[8px] font-bold uppercase tracking-widest border",
                  selectedNode.type === 'breeding' ? "bg-white/20 border-white/30 text-white" :
                  selectedNode.type === 'stopover' ? "bg-migration-blue-glow/20 border-migration-blue-glow/30 text-migration-blue-glow" :
                  "bg-pure-black/40 border-white/10 text-white/60"
                )}>
                  {selectedNode.type === 'breeding' ? '繁殖地' : selectedNode.type === 'stopover' ? '停歇地' : '越冬地'}
                </span>
              </div>
            </div>
            
            <div className="p-6 md:w-1/2 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="ritual-text text-xl font-bold text-white">{selectedNode.name}</h2>
                    <p className="display-text text-[8px] text-white/30 uppercase tracking-widest mt-1">Migration Landmark</p>
                  </div>
                  <button onClick={() => setSelectedNode(null)} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white">
                    <X size={16} />
                  </button>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <p className="display-text text-[7px] font-bold text-white/20 uppercase tracking-widest mb-1">环境简介</p>
                    <p className="text-[11px] text-white/70 leading-relaxed">{selectedNode.description}</p>
                  </div>
                  
                  <div className="bg-red-500/5 border border-red-500/10 p-3 rounded-2xl">
                    <div className="flex items-center gap-2 mb-1">
                      <Zap size={10} className="text-red-400" />
                      <p className="display-text text-[7px] font-bold text-red-400 uppercase tracking-widest">面临威胁</p>
                    </div>
                    <p className="text-[10px] text-red-400/70">{selectedNode.threats}</p>
                  </div>

                  <div className="bg-migration-blue-glow/5 border border-migration-blue-glow/10 p-3 rounded-2xl">
                    <div className="flex items-center gap-2 mb-1">
                      <Wind size={10} className="text-migration-blue-glow" />
                      <p className="display-text text-[7px] font-bold text-migration-blue-glow uppercase tracking-widest">与领养鸟种的关系</p>
                    </div>
                    <p className="text-[10px] text-migration-blue-glow/70 italic">{selectedNode.birdRelationship}</p>
                  </div>
                </div>

                <button 
                  onClick={() => onSelectNode?.(selectedNode)}
                  className="w-full mt-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-[9px] font-bold text-white uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                >
                  <Info size={12} /> 查看详情
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bird Selection List (Horizontal Scroll) */}
      <div className="absolute top-8 left-0 right-0 px-2 flex items-center justify-center gap-1 z-40">
        <button 
          onClick={() => {
            if (scrollContainerRef.current) {
              scrollContainerRef.current.scrollBy({ left: -scrollContainerRef.current.clientWidth - 16, behavior: 'smooth' });
            }
          }}
          className="w-8 h-16 flex items-center justify-center text-white/30 hover:text-white transition-all shrink-0 hover:scale-125"
        >
          <ChevronLeft size={28} strokeWidth={1.5} />
        </button>
        
        <div 
          ref={scrollContainerRef}
          className="flex-1 max-w-2xl overflow-x-auto no-scrollbar flex gap-4 items-start snap-x snap-mandatory px-2"
        >
          {BIRDS.map(bird => (
            <motion.button
              key={bird.id}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                lastInteractionTime.current = Date.now();
                if (selectedBird?.id === bird.id || flashingBirdId === bird.id) {
                  onSelectBird?.(bird);
                } else {
                  setSelectedBird(null);
                  setFlashingBirdId(bird.id);
                  setSelectedNode(null);
                  if (bird.routePoints && bird.routePoints.length > 0) {
                    // Rotate globe to bird's current position
                    const progressIdx = Math.floor((bird.progress / 100) * (bird.routePoints.length - 1));
                    const pos = bird.routePoints[progressIdx];
                    setRotation([-pos[0], -pos[1]]);
                  }
                }
              }}
              className="snap-start flex-shrink-0 flex flex-col items-center gap-2 transition-all w-[calc(100%/6-16px)] min-w-[60px]"
            >
              <div className={cn(
                "w-12 h-12 rounded-full overflow-hidden border-2 transition-all",
                (selectedBird?.id === bird.id || flashingBirdId === bird.id) ? "border-migration-blue-glow shadow-[0_0_15px_rgba(44,116,179,0.5)] scale-110" : "border-white/20 opacity-70 hover:opacity-100"
              )}>
                <img 
                  src={bird.avatar25d} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                  }}
                />
              </div>
              <div className="text-center w-full">
                <p className={cn(
                  "ritual-text text-[10px] font-bold truncate w-full transition-colors",
                  (selectedBird?.id === bird.id || flashingBirdId === bird.id) ? "text-migration-blue-glow" : "text-white/80"
                )}>{bird.name}</p>
                <p className="display-text text-[7px] text-white/40 uppercase tracking-widest mt-0.5">{bird.isAdopted ? '已领养' : '迁徙中'}</p>
              </div>
            </motion.button>
          ))}
        </div>

        <button 
          onClick={() => {
            if (scrollContainerRef.current) {
              scrollContainerRef.current.scrollBy({ left: scrollContainerRef.current.clientWidth + 16, behavior: 'smooth' });
            }
          }}
          className="w-8 h-16 flex items-center justify-center text-white/30 hover:text-white transition-all shrink-0 hover:scale-125"
        >
          <ChevronRight size={28} strokeWidth={1.5} />
        </button>
      </div>

      {/* Selected Bird Info Card */}
      <AnimatePresence>
        {selectedBird && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="absolute top-24 right-6 w-64 glass-card p-5 rounded-[32px] border-white/10 z-50"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <img 
                  src={selectedBird.avatar25d} 
                  className="w-10 h-10 rounded-xl border border-white/10" 
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400';
                  }}
                />
                <div>
                  <h3 className="ritual-text text-sm font-bold text-white">{selectedBird.name}</h3>
                  <p className="display-text text-[8px] text-white/30 italic">{selectedBird.latinName}</p>
                </div>
              </div>
              <button onClick={() => setSelectedBird(null)} className="text-white/20 hover:text-white">
                <X size={16} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <p className="display-text text-[7px] font-bold text-white/20 uppercase tracking-widest mb-1">迁徙路线</p>
                <p className="text-[10px] text-white/80 leading-relaxed">{selectedBird.migrationRoute}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-2 rounded-xl border border-white/5">
                  <p className="display-text text-[6px] font-bold text-white/20 uppercase mb-1">当前进度</p>
                  <p className="display-text text-xs font-bold text-migration-blue-glow">{selectedBird.progress}%</p>
                </div>
                <div className="bg-white/5 p-2 rounded-xl border border-white/5">
                  <p className="display-text text-[6px] font-bold text-white/20 uppercase mb-1">迁徙状态</p>
                  <p className="display-text text-[9px] font-bold text-white truncate">{selectedBird.status}</p>
                </div>
              </div>

              <button 
                onClick={() => onSelectBird?.(selectedBird)}
                className="w-full py-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 text-[9px] font-bold text-white uppercase tracking-widest transition-all flex items-center justify-center gap-2"
              >
                <Info size={12} /> 查看详情
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};

export default GlobeMap;
