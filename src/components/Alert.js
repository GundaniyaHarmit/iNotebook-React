import React from 'react';

const Alert = ({ alert }) => {

  const capitalize = (word) => {
    if (!word) return "";
    return word.charAt(0).toUpperCase() + word.slice(1);
  };

  return (
    alert && (
      <div className="position-fixed top-0 start-50 translate-middle-x p-3">
      <div className={`alert alert-${alert.type} alert-dismissible fade show`} role="alert">
        <strong>{capitalize(alert.type)}</strong>: {alert.msg}
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="alert"
          aria-label="Close">
        </button>
      </div>
      </div>
    )
  );
};

export default Alert;