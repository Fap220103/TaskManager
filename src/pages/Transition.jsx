import { useState, useTransition, useDeferredValue } from "react";

export default function SearchComparison() {
    const [query1, setQuery1] = useState(""); // Cho useTransition
    const [query2, setQuery2] = useState(""); // Cho useDeferredValue

    const [list, setList] = useState([]);
    const data = Array.from({ length: 5000 }, (_, i) => `Item ${i}`);

    const [isPending, startTransition] = useTransition();
    const deferredQuery = useDeferredValue(query2);

    // --- useTransition ---
    const handleChange1 = (e) => {
        const value = e.target.value;
        setQuery1(value); // Cập nhật input ngay
        startTransition(() => {
            // Lọc danh sách khi rảnh
            const filtered = data.filter((item) => item.includes(value));
            setList(filtered);
        });
    };

    // --- useDeferredValue ---
    const filteredDeferred = data.filter((item) =>
        item.includes(deferredQuery)
    );

    return (
        <div style={{ display: "flex", gap: "50px" }}>
            {/* --- Cột useTransition --- */}
            <div>
                <h3>useTransition</h3>
                <input value={query1} onChange={handleChange1} placeholder="Tìm kiếm..." />
                {isPending && <p>Đang tải...</p>}
                <ul>
                    {list.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </div>

            {/* --- Cột useDeferredValue --- */}
            <div>
                <h3>useDeferredValue</h3>
                <input
                    value={query2}
                    onChange={(e) => setQuery2(e.target.value)}
                    placeholder="Tìm kiếm..."
                />
                <ul>
                    {filteredDeferred.map((item) => (
                        <li key={item}>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
