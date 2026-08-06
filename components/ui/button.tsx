import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-sans text-[0.8125rem] font-semibold uppercase tracking-wider transition-all duration-500 ease-editorial disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        // Ação principal. Verde oliva sólido.
        primary: 'bg-olive text-cream hover:bg-olive-dark',
        // Ação secundária. Contorno fino, sem preenchimento.
        outline:
          'border border-cocoa/25 bg-transparent text-cocoa hover:border-cocoa/60 hover:bg-cocoa hover:text-cream',
        // Sobre fotografia escura.
        light:
          'border border-cream/50 bg-cream/5 text-cream backdrop-blur-[2px] hover:bg-cream hover:text-cocoa',
        ghost: 'text-cocoa hover:text-olive',
      },
      size: {
        sm: 'h-10 px-5',
        md: 'h-12 px-8',
        lg: 'h-14 px-10',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    )
  },
)
Button.displayName = 'Button'

export { Button, buttonVariants }
