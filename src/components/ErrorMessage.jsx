const ErrorMessage = ({ message, onClose }) => (
  <div className="relative w-[400px] bg-red-500 bg-opacity-20 backdrop-blur-md rounded-xl border-2 border-red-300 shadow-glass p-6 fade-in mt-4">
    <div className="flex justify-between items-center">
      <p className="text-white">{message}</p>
      <button onClick={onClose} className="text-white hover:text-gray-300">
        ✖
      </button>
    </div>
  </div>
);

export default ErrorMessage;
