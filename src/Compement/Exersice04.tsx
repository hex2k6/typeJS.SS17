import { useState } from "react";

export default function Exercise04(){
    const [isVisible, setIsVisible] = useState(true);
    const handleToggle = () => {
        setIsVisible(!isVisible);
    }

    return(
        <div>
            <button onClick={handleToggle}>{isVisible ? "Ẩn" : "Hiện"} tiêu đề</button>
            {isVisible && <h2>Tiêu đề văn bản</h2>}
        </div>
    )
}