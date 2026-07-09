import logoMark from '@/assets/brand/logo-mark.png'
import { cn } from '@/utils/cn'

/** Logo background — matches navbar */
export const LOGO_BG = '#fefefd'

/**
 * Official NovaFlow logomark with #fefefd background.
 */
export function LogoMark({ className, title = 'NovaFlow' }) {
  return (
    <img
      src={logoMark}
      alt={title}
      className={cn('h-8 w-auto object-contain', className)}
      style={{ backgroundColor: LOGO_BG }}
      draggable={false}
    />
  )
}

/**
 * Horizontal NovaFlow logo (icon + wordmark).
 */
export default function NovaFlowLogo({
  className,
  iconClassName,
  textClassName,
  showText = true,
  variant = 'horizontal',
}) {
  const isStacked = variant === 'stacked'

  return (
    <span
      className={cn(
        'inline-flex items-center',
        isStacked ? 'flex-col gap-2.5' : 'gap-2.5',
        className,
      )}
    >
      <LogoMark
        className={cn('shrink-0', iconClassName)}
        title={showText ? '' : 'NovaFlow'}
      />
      {showText && (
        <span
          className={cn(
            'font-heading text-lg font-semibold tracking-tight text-text',
            textClassName,
          )}
        >
          NovaFlow
        </span>
      )}
    </span>
  )
}
