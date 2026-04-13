"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

function CardPage() {
  const [Post, setPost] = useState([]);
  const router = useRouter();

  interface post {
    userid: number;
    id: number;
    title: string;
    body: string;
  }
  useEffect(() => {
    async function fetchData() {
      const data = await fetch("https://jsonplaceholder.typicode.com/posts");
      const post = await data.json();
      setPost(post);
    }
    fetchData();
  }, []);

  const handleClick = (id: number) => {
    router.push(`/details/${id}`);
  };

  return (
    <div className="w-full h-full flex flex-wrap gap-4 justify-center mt-20 mb-2">
      {Post.map((p: post) => (
        <button
          key={p.id}
          onClick={() => handleClick(p.id)}
          className="w-[20rem] cursor-pointer flex  flex-col "
        >
          <div
            key={p.id}
            className="w-[20rem]  cursor-pointer flex  flex-col bg-gray-800 p-4 rounded-lg"
          >
            <h1>{p.id}</h1>
            <h2 className="text-indigo-400 uppercase">{p.title}</h2>
            <p className="text-gray-400 mt-2">{p.body}</p>
          </div>
        </button>
      ))}
    </div>
  );
}

export default CardPage;
