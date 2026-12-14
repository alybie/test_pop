import { useEffect, useRef, useState } from "react";
import { useVillage } from "../../core/VillageContext";
import { useImmersiveState } from "./immersiveStore";

export default function ImmersiveJoystick({ store }) {
  const [touch, setTouch] = useState(false);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const padRef = useRef(null);
  const activeId = useRef(null);
  const { talking } = useImmersiveState(store);
  const { place } = useVillage();
  const joystick = store.joystick;

  useEffect(() => {
    setTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    return () => {
      joystick.x = 0;
      joystick.z = 0;
    };
  }, [joystick]);

  const reset = () => {
    joystick.x = 0;
    joystick.z = 0;
    setKnob({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (talking) reset();
  }, [talking]);

  const update = (clientX, clientY) => {
    const pad = padRef.current;
    if (!pad) return;

    const rect = pad.getBoundingClientRect();
    const max = rect.width / 2 - 8;
    let dx = clientX - (rect.left + rect.width / 2);
    let dy = clientY - (rect.top + rect.height / 2);
    const distance = Math.hypot(dx, dy);

    if (distance > max) {
      dx = (dx / distance) * max;
      dy = (dy / distance) * max;
    }

    setKnob({ x: dx, y: dy });
    joystick.x = dx / max;
    joystick.z = dy / max;
  };

  const onPointerDown = (event) => {
    event.preventDefault();
    activeId.current = event.pointerId;
    if (padRef.current?.setPointerCapture) padRef.current.setPointerCapture(event.pointerId);
    update(event.clientX, event.clientY);
  };

  const onPointerMove = (event) => {
    if (activeId.current !== event.pointerId) return;
    update(event.clientX, event.clientY);
  };

  const onPointerEnd = (event) => {
    if (activeId.current !== event.pointerId) return;
    activeId.current = null;
    reset();
  };

  if (!touch || talking || place) return null;

  return (
    <div className="pointer-events-none absolute bottom-4 left-4 z-20 select-none">
      <div
        ref={padRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        style={{ touchAction: "none" }}
        className="pointer-events-auto relative flex h-28 w-28 items-center justify-center rounded-full border border-white/70 bg-white/45 shadow-[0_18px_40px_-22px_rgba(120,70,40,0.85)] backdrop-blur-sm"
      >
        <span className="pointer-events-none absolute inset-3 rounded-full border border-white/60" />
        <div
          className="pointer-events-none flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#FFE7C9] to-[#F3B78B] shadow-[0_10px_18px_-10px_rgba(150,90,60,0.9)]"
          style={{ transform: `translate3d(${knob.x}px, ${knob.y}px, 0)` }}
        >
          <span className="h-2 w-2 rounded-full bg-white/75" />
        </div>
      </div>
    </div>
  );
}