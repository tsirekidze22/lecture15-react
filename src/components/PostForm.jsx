const PostForm = ({ handleCreatePost, title, setTitle, body, setBody }) => {
  return (
    <form onSubmit={handleCreatePost} className="flex flex-col w-[300px]">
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
  );
};

export default PostForm;
