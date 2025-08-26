
import React, {useState} from 'react'


export default function Exersice05() {
  const [inputValue, setInputValue] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  }
    return (
        <div>
            <input type="text" value={inputValue} onChange={handleChange} />
            <p>Giá trị nhập vào: {inputValue}</p>
        </div>
    )
}