import {useState} from 'react'

export default function Exersice06() {
    const [text, setText] = useState("");
    const charCount = text.length;
    const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
  return (
    <div>
        <textarea value={text} onChange={(e) => setText(e.target.value)} rows={4} cols={50} />
        <p>Số ký tự: {charCount}</p>
        <p>Số từ: {wordCount}</p>
    </div>
  )
}
