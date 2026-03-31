import { useState } from "react";
import { useDiff } from "../../hooks/useDiff";
import SvgViewer from "../SVG/SvgViewer";

export default function DiffPage({ id1, id2, setId1, setId2, diffSVG, setDiffSVG }) {
    const { fetchDiff, downloadExcel } = useDiff();

    const handleFetch = async () => {
        const data = await fetchDiff(id1, id2);
        setDiffSVG(data);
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
            <div style={{ marginTop: "20px" }}>
                <span style={{ color: "blue" }}>● Aのみ</span>{" "}
                <span style={{ color: "red" }}>● Bのみ</span>{" "}
                <span style={{ color: "gray" }}>● 共通</span>{" "}
                <span style={{ color: "orange" }}>● 位置同じ・サイズ違い</span>
            </div>
            <SvgViewer title="差分" svg={diffSVG} />
        </div>
    );
}