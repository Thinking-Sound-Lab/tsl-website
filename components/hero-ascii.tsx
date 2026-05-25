"use client";

import { useEffect, useRef } from "react";

const CHARS = " .,:;-=+*xo#%@";

export function HeroAscii() {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		let raf = 0;
		let t = 0;
		let dpr = Math.min(window.devicePixelRatio || 1, 2);
		const fontSize = 12;
		const stepX = fontSize * 0.6;
		const stepY = fontSize;

		const resize = () => {
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			const { clientWidth, clientHeight } = canvas;
			canvas.width = clientWidth * dpr;
			canvas.height = clientHeight * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.font = `${fontSize}px ui-monospace, SFMono-Regular, "JetBrains Mono", Menlo, monospace`;
			ctx.textBaseline = "top";
		};

		resize();
		window.addEventListener("resize", resize);

		const render = () => {
			t += 0.018;
			const w = canvas.clientWidth;
			const h = canvas.clientHeight;
			ctx.clearRect(0, 0, w, h);

			const cols = Math.ceil(w / stepX);
			const rows = Math.ceil(h / stepY);

			const cx = cols * 0.5;
			const cy = rows * 0.5;
			const scan = (Math.sin(t * 0.9) * 0.5 + 0.5) * rows;

			for (let y = 0; y < rows; y++) {
				for (let x = 0; x < cols; x++) {
					const dx = (x - cx) / cols;
					const dy = (y - cy) / rows;
					const d = Math.sqrt(dx * dx + dy * dy);

					const wave =
						Math.sin(x * 0.25 + t * 1.6) *
						Math.cos(y * 0.22 - t * 1.1) *
						(1 - d * 0.6);
					const n = (wave + 1) * 0.5;

					const beamDist = Math.abs(y - scan) / rows;
					const beam = Math.max(0, 0.45 - beamDist * 3.2);

					const intensity = Math.min(1, n * 0.85 + beam);
					if (intensity < 0.12) continue;

					const ci = Math.min(
						CHARS.length - 1,
						Math.floor(intensity * (CHARS.length - 1))
					);
					ctx.fillStyle = `rgba(17, 17, 17, ${0.04 + intensity * 0.22})`;
					ctx.fillText(CHARS[ci], x * stepX, y * stepY);
				}
			}

			raf = requestAnimationFrame(render);
		};

		render();

		return () => {
			cancelAnimationFrame(raf);
			window.removeEventListener("resize", resize);
		};
	}, []);

	return (
		<canvas
			ref={canvasRef}
			aria-hidden
			className="absolute inset-0 h-full w-full"
		/>
	);
}
