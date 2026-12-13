import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/Dashboard')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div className='h-screen w-full'>
    <article className='h-30 w-md rounded-full border border-pink-400'>
      ometh
    </article>
  </div>
}
