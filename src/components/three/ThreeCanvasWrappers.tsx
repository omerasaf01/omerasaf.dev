"use client";

import dynamic from "next/dynamic";

export const DynamicShaderSurface3D = dynamic(
  () => import("./ShaderSurface3D"),
  {
    ssr: false,
    loading: () => null,
  }
);

export const DynamicBookshelfScene3D = dynamic(
  () => import("./BookshelfScene3D"),
  {
    ssr: false,
    loading: () => (
      <div
        aria-hidden="true"
        className="flex h-full w-full items-center justify-center font-mono text-xs text-[#71717a]"
      >
        3D...
      </div>
    ),
  }
);
