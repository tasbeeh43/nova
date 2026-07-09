import { RouterProvider } from 'react-router-dom'
import { AppProviders } from '@/components/providers/AppProviders'
import { router } from '@/router'

function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  )
}

export default App
