'use client'

import * as React from 'react'
import * as LabelPrimitive from '@radix-ui/react-label'

import { cn } from '@/lib/utils'

/**
 * Campos com linha inferior apenas. Caixas fechadas pesariam sobre o creme.
 * O foco acende em verde.
 */
const fieldStyles =
  'w-full border-0 border-b border-olive-deep/20 bg-transparent px-0 py-3 text-[0.9375rem] text-olive-deep transition-colors duration-300 placeholder:text-cocoa/35 hover:border-olive-deep/40 focus:border-olive focus:outline-none focus:ring-0'

const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>
>(({ className, ...props }, ref) => (
  <LabelPrimitive.Root
    ref={ref}
    className={cn('text-eyebrow font-medium uppercase tracking-widest text-olive', className)}
    {...props}
  />
))
Label.displayName = 'Label'

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type = 'text', ...props }, ref) => (
    <input ref={ref} type={type} className={cn(fieldStyles, className)} {...props} />
  ),
)
Input.displayName = 'Input'

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(fieldStyles, 'resize-none leading-relaxed', className)}
      {...props}
    />
  ),
)
Textarea.displayName = 'Textarea'

function FieldError({ children }: { children?: React.ReactNode }) {
  if (!children) return null
  return <p className="mt-2 text-xs text-cocoa/70">{children}</p>
}

export { Label, Input, Textarea, FieldError }
