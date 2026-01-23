import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import PostForm from "./components/PostForm";
import PostsList from "./components/PostsList";
import EditPostModal from "./components/EditPostModal";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [editingPost, setEditingPost] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingBody, setEditingBody] = useState("");

  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get(
          "https://jsonplaceholder.typicode.com/posts",
        );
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
        },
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

  const handleEditPost = (post) => {
    setEditingPost(post);
    setEditingTitle(post.title);
    setEditingBody(post.body);
  };

  const savePost = async () => {
    const payload = {};

    if (editingTitle.trim() !== editingPost.title) {
      payload.title = editingTitle;
    }
    if (editingBody.trim() !== editingPost.body) {
      payload.body = editingBody;
    }
    console.log(payload);
    try {
      const response = await axios.patch(
        `https://jsonplaceholder.typicode.com/posts/${editingPost.id}`,
        payload,
      );
      console.log(response);
      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === editingPost.id ? response.data : post,
        ),
      );

      closeModal();
    } catch (error) {
      console.log(error);
    }
  };

  // const putPost = async () => {
  //   if (editingBody.trim() === "") {
  //     alert("Fill body field");
  //     return;
  //   }
  //   try {
  //     const response = await axios.put(
  //       `https://jsonplaceholder.typicode.com/posts/${editingPost.id}`,
  //       {
  //         title: editingTitle,
  //       },
  //     );

  //     setPosts((prevPosts) =>
  //       prevPosts.map((post) =>
  //         post.id === editingPost.id ? response.data : post,
  //       ),
  //     );

  //     closeModal();
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  const closeModal = () => {
    setEditingPost(null);
    setEditingTitle("");
    setEditingBody("");
  };

  return (
    <>
      <PostForm
        handleCreatePost={createPost}
        title={title}
        setTitle={setTitle}
        body={body}
        setBody={setBody}
      />
      {isLoading ? (
        <img
          src={"/assets/loading.gif"}
          alt="loading..."
          width={50}
          height={50}
        />
      ) : (
        <PostsList {...{ posts, handleEditPost, deletePost }} />
      )}
      {editingPost && (
        <EditPostModal
          {...{
            editingTitle,
            setEditingTitle,
            editingBody,
            setEditingBody,
            savePost,
            closeModal,
          }}
        />
      )}
    </>
  );
}

export default App;
