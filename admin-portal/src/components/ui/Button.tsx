import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
    isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', isLoading, children, ...props }, ref) => {
        return (
            <button
                ref={ref}
                className={cn(
                    "inline-flex items-center justify-center rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-white",
                    "h-11 py-2 px-6 shadow-sm active:scale-[0.98]",
                    {
                        "bg-primary text-white hover:bg-primary-dark shadow-primary/25 shadow-lg": variant === 'primary',
                        "bg-white text-gray-900 border border-gray-200 hover:bg-gray-50": variant === 'secondary',
                        "border border-primary text-primary hover:bg-primary/5": variant === 'outline',
                        "hover:bg-gray-100 text-gray-900 shadow-none": variant === 'ghost',
                    },
                    className
                )}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {children}
            </button>
        );
    }
);

Button.displayName = "Button";
export { Button };
