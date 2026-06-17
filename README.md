# react-toast-native

[![npm](https://img.shields.io/npm/v/react-toast-native.svg)](https://www.npmjs.com/package/react-toast-native)
[![MIT License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![GitHub](https://img.shields.io/badge/GitHub-iamadhitya1-blue?logo=github)](https://github.com/iamadhitya1)
![Zero Dependencies](https://img.shields.io/badge/dependencies-0-brightgreen)
![React](https://img.shields.io/badge/React-17%2B-61DAFB?logo=react)

> Lightweight toast notifications for React. Zero dependencies. 4 types. Fully customizable.

**2 exports. ~80 lines. No config needed.**

<div align="center">
  <img src="./demo.svg" alt="react-toast-native demo" width="520"/>
</div>

---

## Features

- ✅ `success`, `error`, `info`, `warning` types
- ✅ Custom icons per toast
- ✅ Top or bottom positioning
- ✅ Auto-dismiss with configurable duration
- ✅ Click to dismiss
- ✅ Max visible toasts limit
- ✅ Custom color schemes
- ✅ Slide-in animation
- ✅ Zero dependencies — pure React + inline styles

---

## Install

```bash
npm install react-toast-native
```

---

## Usage

### 1. Wrap your app

```jsx
import { ToastProvider } from 'react-toast-native'

export default function App() {
  return (
    <ToastProvider>
      <YourApp />
    </ToastProvider>
  )
}
```

### 2. Use anywhere

```jsx
import { useToast } from 'react-toast-native'

function MyComponent() {
  const { toast } = useToast()

  return (
    <button onClick={() => toast({ message: 'Saved!', type: 'success' })}>
      Save
    </button>
  )
}
```

---

## Toast options

```jsx
toast({
  message: 'Something went wrong',  // required
  type: 'error',                     // 'success' | 'error' | 'info' | 'warning'
  duration: 4000,                    // ms — 0 = persistent (default: 3000)
  icon: '🔥',                        // override default icon
})
```

---

## ToastProvider props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `position` | `string` | `'top'` | `'top'` or `'bottom'` |
| `maxToasts` | `number` | `3` | Max toasts visible at once |
| `colors` | `object` | see below | Override colors per type |

### Custom colors

```jsx
<ToastProvider
  colors={{
    success: { bg: 'rgba(0,20,10,0.95)', border: 'rgba(0,200,100,0.3)', text: '#00c864' },
    error:   { bg: 'rgba(20,0,0,0.95)',  border: 'rgba(255,50,50,0.3)', text: '#ff3232' },
  }}
>
```

---

## Dismiss programmatically

```jsx
const { toast, dismiss } = useToast()

const id = toast({ message: 'Loading…', type: 'info', duration: 0 })
// later:
dismiss(id)
```

---

## Used in Production

Built from the real implementation powering **[Sage](https://joinsage.vercel.app)** and the full **[Rewrite Labs](https://rewritelabs.vercel.app)** app suite.

---

## Author

**[M. Adhitya](https://iamadhitya.vercel.app)** — Founder of [Rewrite Labs](https://rewritelabs.vercel.app), final-year B.Tech Computer Engineering student at IITRAM Ahmedabad. Builds AI products and open source libraries.

## License

MIT © 2025 [M. Adhitya](https://iamadhitya.vercel.app)
