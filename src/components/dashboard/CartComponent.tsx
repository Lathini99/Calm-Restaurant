// Cart.tsx (Reusable Component)
import React from 'react';

interface CartComponentProps {
  title: string;
  count: number;
  borderColor: string;
}

const CartComponent: React.FC<CartComponentProps> = ({ title, count, borderColor }) => {
  return (
    <div className={`border rounded-lg p-4 ${borderColor}`}>
      <div className="font-medium font-inter">{title}</div>
      <div className="text-2xl font-semibold font-inter">{count}</div>
    </div>
  );
};

export default CartComponent;
