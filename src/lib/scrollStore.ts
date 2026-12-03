export interface ScrollMetrics {
  progress: number;
  velocity: number;
}

export const scrollState: ScrollMetrics = {
  progress: 0,
  velocity: 0,
};

export function setScrollMetrics(progress: number, velocity: number) {
  scrollState.progress = Number.isFinite(progress) ? progress : 0;
  scrollState.velocity = Number.isFinite(velocity) ? velocity : 0;
}
