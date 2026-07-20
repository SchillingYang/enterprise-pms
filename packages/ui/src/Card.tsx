import type { ReactNode } from 'react';

export interface CardProps {
  /** 头部插槽（带底部分隔线） */
  header?: ReactNode;
  /** 主体插槽；未提供时回退到 children */
  body?: ReactNode;
  /** 底部插槽（带顶部分隔线与浅色背景） */
  footer?: ReactNode;
  /** body 未提供时的主体内容 */
  children?: ReactNode;
  /** 外层容器附加类名 */
  className?: string;
}

export function Card({
  header,
  body,
  footer,
  children,
  className = '',
}: CardProps) {
  const content = body ?? children;

  return (
    <div
      className={[
        'overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm',
        className,
      ].join(' ')}
    >
      {header && (
        <div className="border-b border-slate-200 px-5 py-4">{header}</div>
      )}
      {content && <div className="px-5 py-4">{content}</div>}
      {footer && (
        <div className="border-t border-slate-200 bg-slate-50 px-5 py-3">
          {footer}
        </div>
      )}
    </div>
  );
}

export default Card;
