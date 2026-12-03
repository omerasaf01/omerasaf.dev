"use client";

import dynamic from "next/dynamic";

export const DynamicShaderSurface3D = dynamic(
  () => import("./ShaderSurface3D"),
  {
    ssr: false,
    loading: () => null,
  }
);
