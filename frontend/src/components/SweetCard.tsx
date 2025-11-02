import React, { useState } from 'react';
import { Sweet } from '../types';

interface SweetCardProps {
  sweet: Sweet;
  isAdmin: boolean;
  onEdit: (sweet: Sweet) => void;
  onDelete: (id: number) => void;
  onPurchase: (id: number, quantity: number) => void;
  onRestock: (id: number, quantity: number) => void;
}

export const SweetCard: React.FC<SweetCardProps> = ({
  sweet,
  isAdmin,
  onEdit,
  onDelete,
  onPurchase,
  onRestock,
}) => {
  const [purchaseQty, setPurchaseQty] = useState(1);
  const [restockQty, setRestockQty] = useState(10);

  return (
    <div className="sweet-card">
      <div className="sweet-header">
        <h3>{sweet.name}</h3>
        <span className="category">{sweet.category}</span>
      </div>
      
      <div className="sweet-details">
        <p className="price">${sweet.price.toFixed(2)}</p>
        <p className={`quantity ${sweet.quantity === 0 ? 'out-of-stock' : ''}`}>
          Stock: {sweet.quantity}
        </p>
      </div>

      <div className="sweet-actions">
        <div className="purchase-section">
          <input
            type="number"
            min="1"
            max={sweet.quantity}
            value={purchaseQty}
            onChange={(e) => setPurchaseQty(parseInt(e.target.value))}
            disabled={sweet.quantity === 0}
          />
          <button
            onClick={() => onPurchase(sweet.id, purchaseQty)}
            disabled={sweet.quantity === 0}
            className="btn btn-primary"
          >
            Purchase
          </button>
        </div>

        {isAdmin && (
          <div className="admin-actions">
            <button onClick={() => onEdit(sweet)} className="btn btn-secondary">
              Edit
            </button>
            <button onClick={() => onDelete(sweet.id)} className="btn btn-danger">
              Delete
            </button>
            <div className="restock-section">
              <input
                type="number"
                min="1"
                value={restockQty}
                onChange={(e) => setRestockQty(parseInt(e.target.value))}
              />
              <button
                onClick={() => onRestock(sweet.id, restockQty)}
                className="btn btn-success"
              >
                Restock
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
