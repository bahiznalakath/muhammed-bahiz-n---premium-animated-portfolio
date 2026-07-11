import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Share2 } from "lucide-react";

interface Node {
  id: string;
  name: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  isCenter: boolean;
  isDragging: boolean;
}

export default function NetworkGraph() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = 450);

    const handleResize = () => {
      if (!container || !canvas) return;
      width = canvas.width = container.clientWidth;
      height = canvas.height = 450;
    };
    window.addEventListener("resize", handleResize);

    // Initialize Node structure
    const nodes: Node[] = [];
    
    // Core master Flutter Center node
    nodes.push({
      id: "flutter",
      name: "Flutter",
      x: width / 2,
      y: height / 2,
      vx: 0,
      vy: 0,
      radius: 35,
      color: "#00E5FF",
      isCenter: true,
      isDragging: false,
    });

    const satellites = [
      { id: "firebase", name: "Firebase", color: "#FFCA28", radius: 20 },
      { id: "php", name: "PHP Backend", color: "#7C4DFF", radius: 22 },
      { id: "rest-api", name: "REST API", color: "#00E676", radius: 20 },
      { id: "mysql", name: "MySQL", color: "#FF8F00", radius: 18 },
      { id: "git", name: "Git", color: "#F4511E", radius: 16 },
      { id: "github", name: "GitHub", color: "#FFFFFF", radius: 18 },
      { id: "android", name: "Android", color: "#3DDC84", radius: 22 },
      { id: "ios", name: "iOS Swift", color: "#FA5D32", radius: 22 },
      { id: "provider", name: "Provider", color: "#0288D1", radius: 18 },
      { id: "getx", name: "GetX", color: "#D500F9", radius: 18 },
      { id: "bloc", name: "BLoC", color: "#00838F", radius: 18 },
    ];

    satellites.forEach((sat, i) => {
      // Circle layout spawn around center
      const angle = (i / satellites.length) * Math.PI * 2;
      const dist = 160 + Math.random() * 40;
      nodes.push({
        id: sat.id,
        name: sat.name,
        x: width / 2 + Math.cos(angle) * dist,
        y: height / 2 + Math.sin(angle) * dist,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: sat.radius,
        color: sat.color,
        isCenter: false,
        isDragging: false,
      });
    });

    // Tracking physics
    let dragNode: Node | null = null;
    let mouse = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Find node under mouse
      for (const node of nodes) {
        const dx = x - node.x;
        const dy = y - node.y;
        if (Math.sqrt(dx * dx + dy * dy) < node.radius) {
          dragNode = node;
          node.isDragging = true;
          break;
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;

      if (dragNode) {
        dragNode.x = mouse.x;
        dragNode.y = mouse.y;
      }

      // Hover checks
      let foundHover = false;
      for (const node of nodes) {
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        if (Math.sqrt(dx * dx + dy * dy) < node.radius) {
          setHoveredNode(node.name);
          foundHover = true;
          break;
        }
      }
      if (!foundHover) setHoveredNode(null);
    };

    const onMouseUp = () => {
      if (dragNode) {
        dragNode.isDragging = false;
        dragNode = null;
      }
    };

    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    // Continuous physics simulation and render loop
    let animationId: number;
    let time = 0;

    const tick = () => {
      time += 0.02;
      ctx.fillStyle = "rgba(5, 5, 5, 0.2)"; // subtle blur trails
      ctx.fillRect(0, 0, width, height);

      const centerNode = nodes[0];
      // Keep center node close to middle of canvas naturally
      if (!centerNode.isDragging) {
        centerNode.x += (width / 2 - centerNode.x) * 0.05;
        centerNode.y += (height / 2 - centerNode.y) * 0.05;
      }

      // Physics logic
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];

        if (n1.isDragging) continue;

        // Pull to center
        if (!n1.isCenter) {
          const dx = centerNode.x - n1.x;
          const dy = centerNode.y - n1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          // Target distance spring
          const targetDist = 170;
          const k = 0.001; // spring coefficient
          const force = (dist - targetDist) * k;
          
          n1.vx += (dx / dist) * force;
          n1.vy += (dy / dist) * force;
        }

        // Repel from other nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const minDist = n1.radius + n2.radius + 35;

          if (dist < minDist && dist > 0) {
            const force = (minDist - dist) * 0.015;
            const fx = (dx / dist) * force;
            const fy = (dy / dist) * force;

            if (!n1.isDragging) {
              n1.vx -= fx;
              n1.vy -= fy;
            }
            if (!n2.isDragging) {
              n2.vx += fx;
              n2.vy += fy;
            }
          }
        }

        // Apply friction and move
        n1.vx *= 0.92;
        n1.vy *= 0.92;
        n1.x += n1.vx;
        n1.y += n1.vy;

        // Bound to container boundaries
        if (n1.x < n1.radius) { n1.x = n1.radius; n1.vx *= -0.5; }
        if (n1.x > width - n1.radius) { n1.x = width - n1.radius; n1.vx *= -0.5; }
        if (n1.y < n1.radius) { n1.y = n1.radius; n1.vy *= -0.5; }
        if (n1.y > height - n1.radius) { n1.y = height - n1.radius; n1.vy *= -0.5; }
      }

      // Draw Connections (Animate continuously)
      for (let i = 1; i < nodes.length; i++) {
        const sat = nodes[i];
        
        ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(centerNode.x, centerNode.y);
        ctx.lineTo(sat.x, sat.y);
        ctx.stroke();

        // Animated neon packets flying along lines representing signals
        const dx = sat.x - centerNode.x;
        const dy = sat.y - centerNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        // Speed coefficient based on index
        const speedMultiplier = 1 + (i % 3) * 0.5;
        const progress = ((time * speedMultiplier) % 1);

        const packetX = centerNode.x + dx * progress;
        const packetY = centerNode.y + dy * progress;

        ctx.beginPath();
        ctx.arc(packetX, packetY, 3, 0, Math.PI * 2);
        ctx.fillStyle = sat.color;
        ctx.shadowColor = sat.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset
      }

      // Draw Nodes
      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);

        // Core fill
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.radius);
        gradient.addColorStop(0, node.isCenter ? "#0A0A0A" : "#141414");
        gradient.addColorStop(1, "#0A0A0A");
        ctx.fillStyle = gradient;
        ctx.fill();

        // Neon outer glow stroke border
        ctx.strokeStyle = node.color;
        ctx.lineWidth = node.isCenter ? 3 : 1.5;
        ctx.stroke();

        // Node title text
        ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
        ctx.font = `bold ${node.isCenter ? "13px" : "10px"} 'Space Grotesk', sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(node.name, node.x, node.y);
      });

      animationId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousedown", onMouseDown);
      canvas.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section id="tech-viz" className="relative w-full max-w-7xl mx-auto px-6 py-12 select-none">
      <div className="flex flex-col items-center justify-center text-center mb-8">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg bg-accent-purple/10 border border-accent-purple/20 flex items-center justify-center">
            <Share2 className="w-4 h-4 text-accent-purple" />
          </div>
          <span className="font-mono text-xs text-accent-purple uppercase tracking-[0.2em] font-semibold">
            Interactive Ecosystem
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
          The Flutter Hub
        </h2>
        <p className="text-[#9CA3AF] text-xs sm:text-sm max-w-sm mt-2 font-light leading-relaxed">
          Interactive technology node graph. Grab, pull, and release nodes to watch elastic physics resolve in real time.
        </p>
      </div>

      {/* Network Container Box */}
      <div
        ref={containerRef}
        className="relative w-full rounded-2xl bg-[#0C0C0C]/50 border border-white/[0.03] backdrop-blur-md shadow-2xl overflow-hidden min-h-[450px]"
      >
        <canvas ref={canvasRef} className="block w-full h-[450px]" />

        {/* Dynamic status indicators in corners (Apple design style) */}
        <div className="absolute top-4 left-4 flex items-center gap-2 font-mono text-[9px] text-[#9CA3AF]/60 tracking-wider uppercase">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent-cyan" />
          </span>
          Physics Engine Active
        </div>

        {hoveredNode && (
          <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-white/[0.02] border border-white/5 backdrop-blur-md font-mono text-[10px] text-accent-cyan">
            Active Focus: {hoveredNode}
          </div>
        )}
      </div>
    </section>
  );
}
