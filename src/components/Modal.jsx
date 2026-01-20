const Modal = ({ children, close }) => {
  return (
    <div className="modal">
      <div className="modal-content">
        <span className="close" onClick={close}>&times;</span>
        {children}
      </div>
    </div>
  );
};

export default Modal;
