import { createRouter, RouterProvider } from "@tanstack/react-router"
import { routeTree } from "./routeTree.gen"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { AuthProvider, useAuth } from "./context/Auth";

const queryClient = new QueryClient();

export  const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  /* context: { user: null, queryClient }*/
  context: { accessToken: null, queryClient }
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

function InnerApp() {
  const auth = useAuth();
  return <RouterProvider router={router} context={{ accessToken: auth.accessToken, queryClient }} />
}
function App() {
  return <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <InnerApp />
    </AuthProvider>
  </QueryClientProvider>

}

export default App
