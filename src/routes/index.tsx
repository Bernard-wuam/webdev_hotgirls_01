import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({

  component: RouteComponent,
})

function RouteComponent() {
  return <section>
    <div className=" w-2/3 px-4 pt-15 relative h-120">
      <div className="absolute top-1/2 -translate-y-1/2 translate-x-10  w-md ">
        <p className="text-5xl text-gray-300 font-semibold">
          Satisfy all your desire more time's than you can count.
        </p>
        <p className="mt-4 text-xl text-gray-100 py-2 rounded-md font-thin">
          with our array for gorgeous exotic girls, ready to give you, the
          expirience of a life time, in the most outlandish way you can ever imagine,
          wether you have big botty, petite, cougher feltish, we got you covered.
        </p>
        <button className="mt-10 px-4 py-2 bg-pink-500 rounded-full text-xl
                 font-semibold text-white">
          Expore more
        </button>
      </div>
      <div className="w-3/5 ml-auto h-full" >
        <img src="https://images.unsplash.com/photo-1624574955759-3de43f283a69"
          alt="" className="w-full h-full object-cover rounded-md" />
      </div>
    </div>
  </section >
}
