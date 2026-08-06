import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

/**
 * Botões retangulares, em caixa alta espaçada.
 * O verde carrega a ação principal. Nada de raio grande nem sombra.
 */
const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-sans text-[0.75rem] font-semibold uppercase tracking-[0.14em] transition-all duration-500 ease-editorial disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-olive text-cream hover:bg-olive-deep',
        outline:
          'border border-olive-deep/25 bg-transparent text-olive-deep hover:border-olive-deep hover:bg-olive-deep hover:text-cream',
        /* Sobre campos verdes escuros. */
        light: 'border border-cream/45 bg-transparent text-cream hover:bg-cream hover:text-olive-deep',
        ghost: 'text-olive-deep hover:text-olive',
      },
      size: {
        sm: 'h-10 px-5',
        md: 'h-12 px-8',
        lg: 'h-[3.25rem] px-10',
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
