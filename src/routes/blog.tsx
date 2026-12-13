import { createFileRoute, notFound } from '@tanstack/react-router'

export const Route = createFileRoute('/blog')({
  component: RouteComponent,
  beforeLoad: ({ context }) => {
    // const user = context.user;
    // if (!user) throw notFound();
  }
})

function RouteComponent() {
  return <div className='pt-15 text-xl h-screen flex justify-center'>
    <div className='h-fit w-120 rounded-md border border-gray-500 p-4'>
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias aut
      corporis, error vitae ducimus, nam quia maiores vel repudiandae eum
      voluptatibus incidunt consequatur, reiciendis consectetur minima
      dolores ratione quibusdam inventore.corporis, error vitae ducimus, nam quia maiores vel repudiandae eum
      voluptatibus incidunt consequatur, reiciendis consectetur minima
      dolores ratione quibusdam inventore.

    </div>
  </div>
}
