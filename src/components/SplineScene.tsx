import React, { Suspense } from 'react';

const Spline = React.lazy(() => import('@splinetool/react-spline'));

interface SplineSceneProps {
  scene: string;
  className?: string;
  onLoad?: (splineApp: any) => void;
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center w-full h-full min-h-[300px]">
      <div className="w-10 h-10 border-2 border-border border-t-primary rounded-full animate-spin" />
    </div>
  );
}

export default function SplineScene({ scene, className, onLoad }: SplineSceneProps) {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Spline
        scene={scene}
        className={className}
        onLoad={onLoad}
      />
    </Suspense>
  );
}
