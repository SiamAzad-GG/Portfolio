import { useEffect, useRef } from "react";

export function Background({ motion }: { motion: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !motion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame = 0;
    const dots = Array.from({ length: 58 }, (_, i) => ({
      x: (i * 83) % innerWidth,
      y: (i * 157) % innerHeight,
      r: (i % 3) + 0.4,
      s: 0.05 + (i % 5) * 0.025,
    }));
    const resize = () => {
      canvas.width = innerWidth;
      canvas.height = innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "rgba(121,190,255,.55)";
      dots.forEach((d) => {
        d.y = (d.y + d.s) % canvas.height;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [motion]);
  return (
    <div className="ambient" aria-hidden="true">
      <div className="planet planet-one" />
      <div className="planet planet-two" />
      <div className="planet planet-three" />
      <div className="planet planet-four" />
      <div className="planet planet-five" />
      <div className="light-line line-one" />
      <div className="light-line line-two" />
      <div className="light-line line-three" />
      <canvas ref={canvasRef} />
      <div className="grain" />
    </div>
  );
}
