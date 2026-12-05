import { useEffect, useRef, useState } from 'react';
import type { SolarSystemController } from '../scene/createSolarSystem.ts';
import type { RenderQuality } from '../scene/quality.ts';

interface SolarSystemCanvasProps {
  quality: RenderQuality;
  paused: boolean;
  reducedMotion: boolean;
  speed: number;
  selectedId: string;
  onSelect: (id: string) => void;
  onController: (controller: SolarSystemController | null) => void;
}

export function SolarSystemCanvas({ quality, paused, reducedMotion, speed, selectedId, onSelect, onController }: SolarSystemCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const controllerRef = useRef<SolarSystemController | null>(null);
  const onSelectRef = useRef(onSelect);
  const onControllerRef = useRef(onController);
  const pausedRef = useRef(paused);
  const speedRef = useRef(speed);
  const selectedIdRef = useRef(selectedId);
  const initialSelectedIdRef = useRef(selectedId);
  const lastSelectedIdRef = useRef(selectedId);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  onSelectRef.current = onSelect;
  onControllerRef.current = onController;
  pausedRef.current = paused;
  speedRef.current = speed;
  selectedIdRef.current = selectedId;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    let cancelled = false;
    let controller: SolarSystemController | null = null;
    let observer: ResizeObserver | undefined;
    let resizeHandler: (() => void) | undefined;
    setLoading(true);
    setError(false);
    void import('../scene/createSolarSystem.ts').then(({ createSolarSystem }) => {
      if (cancelled) return;
      try {
        controller = createSolarSystem(canvas, { quality, reducedMotion, onSelect: (id) => onSelectRef.current(id) });
        controllerRef.current = controller;
        controller.setPaused(pausedRef.current);
        controller.setSpeed(speedRef.current);
        if (selectedIdRef.current !== initialSelectedIdRef.current) controller.focusObject(selectedIdRef.current);
        onControllerRef.current(controller);
        resizeHandler = () => controller?.resize(wrapper.clientWidth, wrapper.clientHeight);
        resizeHandler();
        if (typeof ResizeObserver !== 'undefined') {
          observer = new ResizeObserver(resizeHandler);
          observer.observe(wrapper);
        } else {
          window.addEventListener('resize', resizeHandler);
        }
        setLoading(false);
      } catch {
        setError(true);
        setLoading(false);
        onControllerRef.current(null);
      }
    }).catch(() => {
      if (!cancelled) {
        setError(true);
        setLoading(false);
        onControllerRef.current(null);
      }
    });
    return () => {
      cancelled = true;
      observer?.disconnect();
      if (resizeHandler) window.removeEventListener('resize', resizeHandler);
      controller?.dispose();
      controllerRef.current = null;
      onControllerRef.current(null);
    };
  }, [quality, reducedMotion]);

  useEffect(() => controllerRef.current?.setPaused(paused), [paused]);
  useEffect(() => controllerRef.current?.setSpeed(speed), [speed]);
  useEffect(() => {
    if (lastSelectedIdRef.current !== selectedId) {
      lastSelectedIdRef.current = selectedId;
      if (selectedId) controllerRef.current?.focusObject(selectedId);
    }
  }, [selectedId]);

  return (
    <div className="scene-canvas-wrap" ref={wrapperRef} data-quality={quality}>
      <canvas ref={canvasRef} className="scene-canvas" tabIndex={0} aria-label="Interactive 3D illustration of the solar system. Drag to rotate, use the wheel or a pinch gesture to zoom, and press the reset button to return to the full system." />
      <div className="scene-vignette" aria-hidden="true" />
      {loading && <div className="scene-loading" role="status"><span className="scene-loading-orbit" /><span>Preparing the 3D scene…</span></div>}
      {error && (
        <div className="scene-fallback" role="alert">
          <span className="scene-fallback-icon"><span>!</span></span>
          <strong>3D view is unavailable in this browser</strong>
          <p>You can still find and read about every object using the explorer controls.</p>
        </div>
      )}
      <div className="scene-coordinate" aria-hidden="true"><span className="live-dot" /> SOL SYSTEM · EDUCATIONAL MODEL</div>
    </div>
  );
}
