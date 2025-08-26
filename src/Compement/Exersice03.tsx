import { useState } from "react";

export default function Exercise03(){
    const [color, setColor] = useState("black");
    const handleColor = () => {
        setColor(color === "black" ? "red" : "black");
    }

    return(
        <div>
            <h2 style={{color: color}}> Tiêu đề văn bản</h2>
            <button onClick={handleColor}>Thay đổi màu</button>
        </div>
    )
}

 