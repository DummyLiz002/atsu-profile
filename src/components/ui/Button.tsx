import type { ButtonHTMLAttributes } from 'react'
import { buttonStyles } from './buttonStyles'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: keyof typeof buttonStyles
}

export function Button({ variant = 'primary', className = '', type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={`${buttonStyles[variant]} h-11 rounded-sm px-6 ${className}`} {...props} />
}
