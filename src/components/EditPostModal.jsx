import Modal from "./reusable/Modal";

const EditPostModal = ({
  editingTitle,
  setEditingTitle,
  editingBody,
  setEditingBody,
  savePost,
  closeModal,
}) => {
  return (
    <Modal>
      <input
        type="text"
        value={editingTitle}
        placeholder="Title"
        className="border rounded-md p-2 w-full"
        onChange={(e) => setEditingTitle(e.target.value)}
      />
      <textarea
        type="text"
        value={editingBody}
        placeholder="Body"
        className="border rounded-md p-2 w-full mt-2 mb-4"
        onChange={(e) => setEditingBody(e.target.value)}
      />

      <div className="flex gap-x-4">
        <button
          className="border cursor-pointer rounded-md p-2 bg-yellow-400"
          onClick={savePost}
        >
          Save
        </button>
        {/* <button
                className="border cursor-pointer rounded-md p-2 bg-yellow-400"
                onClick={patchPost}
              >
                patch Post
              </button>
              <button
                className="border cursor-pointer rounded-md p-2 bg-yellow-400"
                onClick={putPost}
              >
                put Post
              </button> */}
        <button
          className="border cursor-pointer rounded-md p-2 bg-yellow-400"
          onClick={closeModal}
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
};

export default EditPostModal;
