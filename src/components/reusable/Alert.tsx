import React from 'react';
import { MdError } from 'react-icons/md';
import { SiTicktick } from "react-icons/si";

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
}

const Alert: React.FC<AlertProps> = ({ type, message }) => {
  const baseClasses = 'py-4 ps-4 pe-20 rounded-lg flex items-center gap-3';
  let typeClasses = '';
  let icon = null;

  switch (type) {
    case 'success':
      typeClasses = 'text-green-700 bg-green-100 dark:bg-green-200 dark:text-green-800';
      icon = <SiTicktick className="text-green-700" />;
      break;
    case 'error':
      typeClasses = 'text-red-700 bg-red-100 dark:bg-red-200 dark:text-red-800';
      icon = <MdError className="text-red-700" />;
      break;
    case 'warning':
      typeClasses = 'text-yellow-700 bg-yellow-100 dark:bg-yellow-200 dark:text-yellow-800';
      break;
    case 'info':
      typeClasses = 'text-blue-700 bg-blue-100 dark:bg-blue-200 dark:text-blue-800';
      break;
    default:
      break;
  }

  return (
    <div className={`${baseClasses} ${typeClasses}`} role="alert">
      {icon}
      <p>{message}</p>
    </div>
  );
};

export default Alert;