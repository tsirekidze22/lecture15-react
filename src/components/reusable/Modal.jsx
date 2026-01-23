const Modal = ({ children }) => {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center">
      <div className="bg-white rounded-md p-4 max-w-[500px] w-full">
        {children}
      </div>
    </div>
  );
};

export default Modal;
