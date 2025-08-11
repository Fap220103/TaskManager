import { useEffect, useState } from "react";

export const EffectExample = () => {
    const [data, setData] = useState([]);
    const [showPedro, setShowPedro] = useState(false);
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts')
            .then((res) => res.json())
            .then((data) => {
                setData(data);
            })
            .catch((error) => {
                console.error('Lỗi khi gọi API:', error);
            });
    }, []);

    useEffect(() => {
        console.log('Dữ liệu đã được cập nhật:');
    }, [showPedro]);
    return (
        <div>
            <button onClick={() => setShowPedro((prev) => !prev)}>Toggle</button>
            <h1>Posts</h1>
            <ul>
                {data.map((post) =>(
                    <li>{post.title}</li>
                ))}
                        
            </ul>
        </div>
    );
}



