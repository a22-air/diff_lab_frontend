import './App.css';
import { useState } from "react"
import DiffControls from "./components/Diff/DiffControls";
import {
  fetchRingApi,
  fetchSettingsApi,
  saveSettingApi,
  updateSettingApi,
  deleteSettingApi,
  fetchRingByItemApi
} from "./services/api";
import RingForm from "./components/RingForm/RingForm";
import SettingsList from "./components/Settings/SettingsList";
import SvgViewer from "./components/SVG/SvgViewer";

function App() {
  const [count, setCount] = useState(8);
  const [radius, setRadius] = useState(30);
  const [ringRadius, setRingRadius] = useState(150);
  const [color, setColor] = useState("blue");
  const [svg, setSvg] = useState("");
  const [svgA, setSvgA] = useState("");
  const [svgB, setSvgB] = useState("");
  const [diffSvg, setDiffSvg] = useState("");
  const [settings, setSettings] = useState([]);
  const [editId, setEditId] = useState(null);
  const [id1, setId1] = useState("");
  const [id2, setId2] = useState("");

  const fetchRing = async () => {
    const text = await fetchRingApi({
      count,
      radius,
      ring_radius: ringRadius,
      color
    });

    setSvg(text);
  };

  const saveData = async () => {
    const data = {
      count,
      radius,
      ringRadius,
      color
    };

    if (editId) {
      await updateSettingApi(editId, data);
    } else {
      await saveSettingApi(data);
    }

    setEditId(null);
    fetchSettings();
  };

  const fetchSettings = async () => {
    const data = await fetchSettingsApi();
    setSettings(data || []);
  };

  const drawFromHistory = async (item) => {
    const text = await fetchRingByItemApi(item);

    if (!svgA) {
      setSvgA(text);
      setId1(item.id);
    } else {
      setSvgB(text);
      setId2(item.id);
    }
  }

  const deleteSetting = async (id) => {
    if (!id) return;

    await deleteSettingApi(id);
    fetchSettings();
  };

  const startEdit = (item) => {
    setEditId(item.id);
    setCount(item.count);
    setRadius(item.radius);
    setRingRadius(item.ring_radius);
    setColor(item.color)
  };

  const reset = () => {
    setSvgA("");
    setSvgB("");
    setDiffSvg("");
    setId1("");
    setId2("");
  };

  const downloadExcel = () => {
  const id1 = 1;
  const id2 = 2;

  window.open(`/export?id1=${id1}&id2=${id2}`);
};

  return (
    <div style={{ padding: "20px" }}>
      <h1>リング円生成アプリ</h1>
      <div style={{ display: "flex", gap: "100px" }}>
        <div>
          <RingForm
            count={count}
            setCount={setCount}
            radius={radius}
            setRadius={setRadius}
            ringRadius={ringRadius}
            setRingRadius={setRingRadius}
            color={color}
            setColor={setColor}
            onGenerate={fetchRing}
            onSave={saveData}
            editId={editId}
            fetchSettings={fetchSettings}
          />
        </div>
        <div>
          <SettingsList
            settings={settings}
            onDraw={drawFromHistory}
            onDelete={deleteSetting}
            onEdit={startEdit}
          />
        </div>
        <div>
          <SvgViewer title="生成" svg={svg} />
        </div>
      </div>

      <div style={{ display: "flex", gap: "20px" }}>
        <SvgViewer title="A" svg={svgA} />
        <SvgViewer title="B" svg={svgB} />
      </div>
      <div>
          <DiffControls
            id1={id1}
            id2={id2}
            setId1={setId1}
            setId2={setId2}
            diffSVG={diffSvg}
            setDiffSVG={setDiffSvg}
          />
          <button onClick={reset}>リセット</button>
          <button onClick={downloadExcel}>Excel出力</button>
      </div>
    </div>
  );
}

export default App;
