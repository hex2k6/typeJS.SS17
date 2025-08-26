import React, { useState } from 'react'

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

export default function Exersice02() {
const [user] = useState<Product>({ id: 1, name: 'Product A', price: 100, quantity: 10 });
  return (
    <div>
      <h3>Thong tin san pham</h3>
      <p>Id: {user.id}</p>
      <p>Ten san pham: {user.name}</p>
      <p>Gia: {user.price}</p>
      <p>So luong: {user.quantity}</p>
    </div>
  )
}

