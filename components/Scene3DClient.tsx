"use client";

import dynamic from "next/dynamic";
import type { Scene3DVariant } from "./Scene3D";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 m-auto h-3/4 w-3/4 rounded-full bg-gradient-to-br from-white via-[#dfe7ff] to-[#9fb4ff]/50 opacity-60" />
  ),
});

export default function Scene3DClient({ variant }: { variant?: Scene3DVariant }) {
  return (
    <div className="absolute inset-0">
      <Scene3D variant={variant} />
    </div>
  );
}
