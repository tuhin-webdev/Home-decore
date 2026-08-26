import React from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { CheckCircle2, Info } from 'lucide-react';

export const Toast = () => {
  const { toasts } = useFurniture();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`toast ${toast.type === 'success' ? 'toast-success' : ''}`}
        >
          <div className="toast-icon">
            {toast.type === 'success' ? (
              <CheckCircle2 size={20} color="#198754" />
            ) : (
              <Info size={20} color="#FF5400" />
            )}
          </div>
          <div className="toast-content">
            <h5>{toast.type === 'success' ? 'Success' : 'Notice'}</h5>
            <p>{toast.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

