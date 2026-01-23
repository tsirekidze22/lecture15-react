import Card from "./reusable/Card";

const PostsList = ({ posts, handleEditPost, deletePost }) => {
  console.log(posts, "posts");
  return (
    <ul className="flex flex-wrap gap-3 m-5">
      {posts.map((item) => (
        <li key={item.id} className="w-[250px]">
          <Card>
            <h2 className="text-lg text-blue-400 mb-4">{item.title}</h2>
            <p>{item.body}</p>
            <button
              className="border cursor-pointer rounded-md p-2 bg-yellow-400"
              onClick={() => handleEditPost(item)}
            >
              Edit
            </button>
            <button
              className="border cursor-pointer rounded-md p-2 bg-red-400"
              onClick={() => deletePost(item.id)}
            >
              Delete
            </button>
          </Card>
        </li>
      ))}
    </ul>
  );
};

export default PostsList;
