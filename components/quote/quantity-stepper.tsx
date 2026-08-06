'use client'

import { Minus, Plus } from 'lucide-react'

import { cn } from '@/lib/utils'

interface QuantityStepperProps {
  value: number
  step: number
  min: number
  unit: string
  onChange: (value: number) => void
  label: string
}

export function QuantityStepper({
  value,
  step,
  min,
  unit,
  onChange,
  label,
}: QuantityStepperProps) {
  const canDecrease = value > min

  return (
    <div className="inline-flex items-center border border-olive-deep/15">
      <StepperButton
        label={`Diminuir quantidade de ${label}`}
        disabled={!canDecrease}
        onClick={() => onChange(Math.max(min, value - step))}
      >
        <Minus className="size-3.5" strokeWidth={1.5} />
      </StepperButton>

      <span className="min-w-[4.5rem] px-2 text-center text-sm tabular-nums text-olive-deep">
        {value}
        <span className="ml-1 text-[0.6875rem] uppercase tracking-wider text-cocoa/50">
          {unit === 'projeto' ? 'proj.' : unit === 'unidade' ? 'un.' : unit}
        </span>
      </span>

      <StepperButton
        label={`Aumentar quantidade de ${label}`}
        onClick={() => onChange(value + step)}
      >
        <Plus className="size-3.5" strokeWidth={1.5} />
      </StepperButton>
    </div>
  )
}

function StepperButton({
  children,
  label,
  onClick,
  disabled,
}: {
  children: React.ReactNode
  label: string
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        'flex h-9 w-9 items-center justify-center text-cocoa/60 transition-colors duration-300',
        'hover:bg-olive-mist hover:text-olive-deep disabled:pointer-events-none disabled:opacity-25',
      )}
    >
      {children}
    </button>
  )
}
