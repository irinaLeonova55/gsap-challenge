import { Link } from "react-router-dom";

const Home = () => {
    const pages = [
        {
            id: 1,
            title: "Frame by Frame",
            path: "/gsap-1"
        },
        {
            id: 2,
            title: "Progress",
            path: "/gsap-2"
        },
        {
            id: 3,
            title: "Focus",
            path: "/gsap-3"
        },
        {
            id: 4,
            title: "Ring",
            path: "/gsap-4"
        },
            {
            id: 5,
            title: "Paper Letters",
            path: "/gsap-5"
        },
                    {
            id: 6,
            title: "Architect Menu",
            path: "/gsap-6"
        }
    ]
  return (
    <main className="w-full h-full">
      <div className="flex flex-col justify-start h-full bg-amber-50">
        <h1 className="text-3xl font-bold"></h1>
        <ul>
          {pages.map((page) => (
            <li key={page.id} className="flex flex-row gap-2 p-5 hover:bg-zinc-800/50 rounded-lg">
                <p>{page.id}</p>
                <div className="flex flex-col gap-2 flex-1">
                <Link
                  to={page.path}
                  className="text-md font-semibold text-blue-600"
                >
                  {page.title}
                </Link>
              </div>
            </li>
          )
        )}
        </ul>
      </div>
    </main>
  )
}

export default Home
