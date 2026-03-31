import { useState } from "react";
import { useDiff } from "../hooks/useDiff";

export default function DiffPage({ id1, id2, setId1, setId2 }) {
    const { fetchDiff, downloadExcel } = useDiff();
    const [result, setResult] = useState("");

    const handleFetch = async () => {
        const data = await fetchDiff(id1, id2);
        setResult(data);
    };

    return (
        <div>
            <input
                placeholder="ID1"
                value={id1}
                onChange={(e) => setId1(e.target.value)}
            />

            <input
                placeholder="ID2"
                value={id2}
                onChange={(e) => setId2(e.target.value)}
            />

            <button onClick={handleFetch}>差分取得</button>

            <button onClick={() => downloadExcel(id1, id2)}>Excel出力</button>

            <div dangerouslySetInnerHTML={{ __html: result }} />
        </div>
    );
}