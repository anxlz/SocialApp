import { useEffect } from "react";
import { IoClose } from "react-icons/io5";

export default function ImageModal({ image, onClose }) {
  useEffect(() => {
    if(!image) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [image]);

  if (!image) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-opacity"
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white text-2xl hover:scale-110 transition-transform focus:outline-none focus:ring-2 focus:ring-white rounded cursor-pointer"
      >
        <IoClose />
      </button>

      <img
        src={image}
        alt="preview"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[80vh] max-w-[95vw] sm:max-w-2xl rounded-2xl shadow-xl transform transition-transform duration-200 hover:scale-105"
      />
    </div>
  );
}
