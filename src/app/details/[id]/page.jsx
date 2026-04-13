
import Link from "next/link"
async function CardSection({ params }) {


    const { id } = await params

    const data = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    const post = await data.json()

    return (
        <div className=" w-full h-screen flex items-center justify-center">
            <div className="relative w-[30rem] h-[25rem] bg-gray-600 rounded-2xl p-4 flex flex-col items-center justify-center">
                <button className="absolute top-4 right-4 ">
                    <Link href="/card" className="text-md text-red-700 hover:text-red-500 active:text-red-900">
                        Back to card
                    </Link>
                </button>
                <h1>{post.id}</h1>
                <h1 className="uppercase font-semibold  text-2xl text-blue-700">{post.title}</h1>
                <p>{post.body}</p>
                <button className="w-full mt-4  cursor-pointer active:scale-95 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
                    Click me
                </button>
            </div>
        </div>
    )
}

export default CardSection