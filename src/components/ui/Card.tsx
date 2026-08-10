import { forwardRef, type HTMLAttributes } from 'react';
import { cn } from '@/utils/helpers';

export interface CardProps extends HTMLAttributes<HTMLDivElement> { variant?: 'default' | 'elevated' | 'interactive'; padding?: 'none' | 'sm' | 'md' | 'lg'; }
export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', padding = 'md', children, ...props }, ref) => {
    const variantClasses = { default: 'glass-card', elevated: 'glass-elevated rounded-2xl', interactive: 'glass-card hover:shadow-[var(--shadow-glass-lg)] hover:-translate-y-1' };
    const paddingClasses = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' };
    return <div ref={ref} className={cn(variantClasses[variant], paddingClasses[padding], className)} {...props}>{children}</div>;
  }
);
Card.displayName = 'Card';

export const CardHeader = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => <div ref={ref} className={cn('mb-4', className)} {...props}>{children}</div>);
CardHeader.displayName = 'CardHeader';

export const CardTitle = forwardRef<HTMLHeadingElement, HTMLAttributes<HTMLHeadingElement> & { as?: 'h1' | 'h2' | 'h3' | 'h4' }}>(({ className, as: Component = 'h3', children, ...props }, ref) => <Component ref={ref} className={cn('heading-3 text-lg', className)} {...props}>{children}</Component>);
CardTitle.displayName = 'CardTitle';

export const CardDescription = forwardRef<HTMLParagraphElement, HTMLAttributes<HTMLParagraphElement>>(({ className, children, ...props }, ref) => <p ref={ref} className={cn('body-sm text-[rgb(var(--color-text-muted))]', className)} {...props}>{children}</p>);
CardDescription.displayName = 'CardDescription';

export const CardContent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => <div ref={ref} className={cn(className)} {...props}>{children}</div>);
CardContent.displayName = 'CardContent';

export const CardFooter = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => <div ref={ref} className={cn('mt-4 pt-4 border-t border-[rgb(var(--color-glass-border))] flex items-center gap-3', className)} {...props}>{children}</div>);
CardFooter.displayName = 'CardFooter';