import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  // const response = await fetch(url);
  // const data = await response.json();

  // const response = await axios.get(url);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get("https://jsonplaceholder.typicode.com/posts");
        console.log(data);
        setPosts(data);
        setIsLoading(false);
      } catch (error) {
        console.log(error);
      }
    };

    fetchPosts();
  }, []);

  const createPost = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "https://jsonplaceholder.typicode.com/posts",
        {
          title,
          body,
          userId: 1,
        }
      );
      setPosts((prevPosts) => [response.data, ...prevPosts]);
      setTitle("");
      setBody("");
    } catch (error) {
      console.log(error);
    }
  };

  const deletePost = async (id) => {
    try {
      await axios.delete(`https://jsonplaceholder.typicode.com/posts/${id}`);
      setPosts((prevPosts) => prevPosts.filter((item) => item.id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <form onSubmit={createPost} className="flex flex-col w-[300px]">
        <input
          type="text"
          value={title}
          placeholder="Title"
          className="border rounded-md p-2 w-full"
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          type="text"
          value={body}
          placeholder="Body"
          className="border rounded-md p-2 w-full mt-2 mb-4"
          onChange={(e) => setBody(e.target.value)}
        />
        <button
          className="border cursor-pointer rounded-md p-2 w-full bg-green-400"
          type="submit"
        >
          Send
        </button>
      </form>
      {isLoading ? (
        <img
          src={"/assets/loading.gif"}
          alt="loading..."
          width={50}
          height={50}
        />
      ) : (
        <ul className="flex flex-wrap gap-3 m-5">
          {posts.map((item) => (
            <li
              key={item.id}
              className="border p-3 rounded-sm shadow-lg w-[250px]"
            >
              <h2 className="text-lg text-blue-400 mb-4">{item.title}</h2>
              <p>{item.body}</p>
              <button
                className="border cursor-pointer rounded-md p-2 bg-red-800"
                onClick={() => deletePost(item.id)}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default App;
