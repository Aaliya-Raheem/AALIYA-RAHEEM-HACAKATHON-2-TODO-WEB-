import React from 'react';

interface LoadingSkeletonProps {
  width?: string;
  height?: string;
  borderRadius?: string;
  marginBottom?: string;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  width = '100%',
  height = '20px',
  borderRadius = 'var(--border-radius-sm)',
  marginBottom = 'var(--spacing-sm)',
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius,
        marginBottom,
        background: 'linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%)',
        backgroundSize: '200% 100%',
        animation: 'loading 1.5s infinite',
      }}
    />
  );
};

export default LoadingSkeleton;