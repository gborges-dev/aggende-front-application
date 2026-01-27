import { cn } from '../utils/cn';

interface SkeletonProps {
    className?: string;
    variant?: 'rectangle' | 'circle';
}

export const Skeleton = ({ className, variant = 'rectangle' }: SkeletonProps) => {
    return (
        <div
            className={cn(
                "animate-pulse bg-secondary-200 dark:bg-secondary-800",
                variant === 'circle' ? "rounded-full" : "rounded-md",
                className
            )}
        />
    );
};
