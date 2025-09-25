import React from 'react';
import { ToastContainer as BaseToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ToastContainer = () => {
  return (
    <BaseToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      toastClassName={() =>
        'bg-white text-black shadow-xl border border-gray-300 rounded-xl px-4 py-3'
      }
      bodyClassName="text-sm font-medium"
      closeButton={false}
    />
  );
};

export default ToastContainer;
