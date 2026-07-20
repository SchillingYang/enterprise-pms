import { useId, type InputHTMLAttributes, type ReactNode } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** 标签文字（点击聚焦到输入框） */
  label?: string;
  /** 校验错误提示；存在时输入框进入错误态 */
  error?: string;
  /** 帮助提示；无 error 时展示 */
  hint?: string;
  /** 前缀图标（输入框左侧） */
  prefixIcon?: ReactNode;
}

export function Input({
  label,
  error,
  hint,
  prefixIcon,
  id,
  className = '',
  disabled,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const hasError = Boolean(error);
  const descriptionId = `${inputId}-description`;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {prefixIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
            {prefixIcon}
          </span>
        )}
        <input
          id={inputId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError || hint ? descriptionId : undefined}
          className={[
            'block w-full rounded-md border bg-white py-2 text-sm text-slate-900 shadow-sm transition-colors',
            'placeholder:text-slate-400',
            'focus:outline-none focus:ring-2',
            prefixIcon ? 'pl-10' : 'pl-3.5',
            'pr-3.5',
            hasError
              ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
              : 'border-slate-300 focus:border-blue-500 focus:ring-blue-200',
            disabled && 'cursor-not-allowed bg-slate-50 text-slate-400',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
          {...rest}
        />
      </div>

      {(hasError || hint) && (
        <p
          id={descriptionId}
          className={
            hasError
              ? 'mt-1.5 text-sm text-red-600'
              : 'mt-1.5 text-sm text-slate-500'
          }
        >
          {hasError ? error : hint}
        </p>
      )}
    </div>
  );
}

export default Input;
