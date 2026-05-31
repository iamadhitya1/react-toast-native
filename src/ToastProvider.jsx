import React, { useState, useCallback, createContext, useContext } from 'react'

const ToastContext = createContext(null)

const ICONS = {
  success: '✓',
  error: '✕',
  info: 'ℹ',
  warning: '⚠',
}

const COLORS = {
  success: { bg: 'rgba(13,26,16,0.97)', border: 'rgba(82,183,136,0.3)', text: '#52B788' },
  error:   { bg: 'rgba(26,13,13,0.97)', border: 'rgba(240,96,96,0.3)',  text: '#f06060' },
  info:    { bg: 'rgba(13,20,32,0.97)', border: 'rgba(96,160,255,0.3)', text: '#60a0ff' },
  warning: { bg: 'rgba(26,20,0,0.97)',  border: 'rgba(240,180,41,0.3)', text: '#F0B429' },
}

/**
 * ToastProvider — wrap your app with this.
 *
 * @param {object}  props
 * @param {node}    props.children
 * @param {string}  props.position   - 'top' | 'bottom' (default: 'top')
 * @param {number}  props.maxToasts  - max visible at once (default: 3)
 * @param {object}  props.colors     - override color scheme per type
 */
export function ToastProvider({
  children,
  position = 'top',
  maxToasts = 3,
  colors = {},
}) {
  const [toasts, setToasts] = useState([])

  const toast = useCallback(({
    message,
    type = 'success',
    duration = 3000,
    icon,
  }) => {
    const id = Date.now() + Math.random()
    setToasts(prev => {
      const next = [...prev, { id, message, type, icon }]
      return next.slice(-maxToasts)
    })
    if (duration > 0) {
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, duration)
    }
    return id
  }, [maxToasts])

  const dismiss = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const mergedColors = { ...COLORS, ...colors }

  const positionStyle = position === 'bottom'
    ? { bottom: 16, top: 'auto' }
    : { top: 16 }

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div style={{
        position: 'fixed',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        width: '100%',
        maxWidth: 360,
        padding: '0 16px',
        pointerEvents: 'none',
        ...positionStyle,
      }}>
        {toasts.map(t => {
          const c = mergedColors[t.type] || mergedColors.info
          return (
            <div
              key={t.id}
              onClick={() => dismiss(t.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '12px 16px',
                borderRadius: 16,
                border: `1px solid ${c.border}`,
                background: c.bg,
                backdropFilter: 'blur(12px)',
                color: c.text,
                fontSize: 13,
                fontWeight: 500,
                boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
                pointerEvents: 'auto',
                cursor: 'pointer',
                animation: 'rtn-slide-in 0.2s ease',
                fontFamily: 'inherit',
              }}
            >
              <span style={{ fontSize: 14, flexShrink: 0 }}>
                {t.icon || ICONS[t.type] || ICONS.info}
              </span>
              <span style={{ flex: 1, color: 'rgba(255,255,255,0.85)' }}>{t.message}</span>
            </div>
          )
        })}
      </div>
      <style>{`
        @keyframes rtn-slide-in {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </ToastContext.Provider>
  )
}

/**
 * useToast — returns { toast, dismiss } from the nearest ToastProvider.
 *
 * toast({ message, type, duration, icon })
 * dismiss(id)
 */
export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}
