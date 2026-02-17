import React from 'react'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary'
  size?: 'sm' | 'md' | 'lg'
  fullwidth?: boolean
  className?: string
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', fullwidth = false, className = '', children, ...props }, ref) => {
    const baseClass = 'btn'
    const variantClass = `${baseClass}--${variant}`
    const sizeClass = `${baseClass}--${size}`
    const fullwidthClass = fullwidth ? `${baseClass}--fullwidth` : ''
    
    const combinedClasses = [baseClass, variantClass, sizeClass, fullwidthClass, className]
      .filter(Boolean)
      .join(' ')

    return (
      <button ref={ref} className={combinedClasses} {...props}>
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'

export default Button
