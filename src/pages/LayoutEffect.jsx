import { useState, useLayoutEffect, useEffect, useRef } from "react"; 

const LayoutEffect = () => {
    const [messages, setMessages] = useState(["Hello", "How are you?"]);
    const bottomRef = useRef();
    const [inputValue, setInputValue] = useState("");
    // useEffect(() => {
    //     bottomRef.current.scrollIntoView();
    // }, [messages]);
    useLayoutEffect(() => {
        bottomRef.current.scrollIntoView();
    }, [messages]);

    const onChangeInput = (e) => {
        setInputValue(e.target.value);
    }
    return (
        <div style={{ height: "100px", overflowY: "auto", border: "1px solid black" }}>
            {messages.map((msg, index) => (
                <p key={index}>{msg}</p>
            ))}
            <div ref={bottomRef} />
            <input type="text" placeholder="Type a message" onChange={(e)=> onChangeInput(e)} />
            <button onClick={() => setMessages([...messages, inputValue])}>Add</button>
             <h1 className="text-3xl font-bold underline">Xin chào Tailwind CSS v4!</h1>
        </div>
    );
}

export default LayoutEffect
