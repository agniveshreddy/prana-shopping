import { useQuery } from '@tanstack/react-query'
import { Link, Route, Routes } from 'react-router'
import { z } from 'zod'
import CartProvider from './cart/cartContext'

const starterSchema = z.object({
  message: z.string().min(1),
})

function Home() {
  const { data, isPending, isError } = useQuery({
    queryKey: ['starter'],
    queryFn: async () => starterSchema.parse({ message: 'Your starting point is ready.' }),
  })

  return (
    <CartProvider>
      <main className="container">
        <p className="eyebrow">YOUR NEXT PROJECT STARTS HERE</p>
        <h1>Build something <span>great.</span></h1>
        <p className="intro">A clean foundation for your React application, with the essentials already connected.</p>
        <div className="status" role="status">
          <span className="status-dot" />
          {isPending ? 'Getting things ready…' : isError ? 'Something went wrong.' : data.message}
        </div>
        <div className="divider" />
        <p className="section-label">INCLUDED IN YOUR STARTER</p>
        <div className="stack">
          {['React + TypeScript', 'React Router', 'TanStack Query', 'Zod', 'ESLint'].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <p className="hint">Start building by editing the home page.</p>
      </main>
    </CartProvider>
  )
}

function NotFound() {
  return (
    <main className="container">
      <p className="eyebrow">PAGE NOT FOUND</p>
      <h1>Nothing here <span>yet.</span></h1>
      <p className="intro">The page you are looking for does not exist.</p>
      <Link to="/">Return home</Link>
    </main>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}