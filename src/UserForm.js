import React, { useState } from 'react';

function UseForm() {
  const [pending, setPending] = useState(0); // الطلبات المعلقة
  const [all, setAll] = useState(0);         // كل الطلبات

  const handleAddOrder = () => {
    setPending(prev => prev + 1);

    // بعد 3 ثواني نحول الطلب من pending إلى all
    setTimeout(() => {
      setPending(prev => prev - 1);
      setAll(prev => prev + 1);
    }, 3000);
  };

  return (
    <div>
      <h2>Pending: {pending}</h2>
      <h2>All: {all}</h2>

      <button onClick={handleAddOrder}>Add Order</button>
    </div>
  );
}

export default UseForm;
