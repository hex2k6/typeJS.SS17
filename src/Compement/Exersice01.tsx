import { useState } from 'react'

export default function Exersice01() {
  const [userName] = useState("Bui Van Phuong");
  return (
    <div>
      <h4> ho ten: {userName}</h4>
    </div>
  )
}
