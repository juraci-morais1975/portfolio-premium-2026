import type { ButtonHTMLAttributes, HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react'

type ButtonVariant = 'primary' | 'secondary' | 'ghost'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; icon?: ReactNode }
export function Button({ variant = 'primary', icon, className = '', children, ...props }: ButtonProps) {
  return <button className={`button button-${variant} ${className}`.trim()} {...props}>{children}{icon}</button>
}

type CardProps = HTMLAttributes<HTMLElement> & { as?: 'article' | 'section' | 'div' }
export function Card({ as: Element = 'article', className = '', children, ...props }: CardProps) {
  return <Element className={`glass-card ${className}`.trim()} {...props}>{children}</Element>
}

export function Badge({ className = '', children, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={`badge ${className}`.trim()} {...props}>{children}</span>
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { icon?: ReactNode; label?: string }
export function Input({ icon, label, id, className = '', ...props }: InputProps) {
  return <label className={className}>{label && <span className="field-label">{label}</span>}<span className="input-shell">{icon}<input id={id} {...props}/></span></label>
}

type AlertProps = HTMLAttributes<HTMLDivElement> & { tone?: 'success' | 'info'; icon?: ReactNode; title: string }
export function Alert({ tone = 'info', icon, title, children, className = '', ...props }: AlertProps) {
  return <div className={`alert alert-${tone} ${className}`.trim()} {...props}>{icon}<span><strong>{title}</strong>{children && <small>{children}</small>}</span></div>
}
