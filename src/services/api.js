const BASE_URL = "http://127.0.0.1:8000";

// SVG生成
export const fetchRingApi = async (params) => {
  const query = new URLSearchParams(params).toString();

  const res = await fetch(`${BASE_URL}/ring?${query}`);
  return res.text();
};

// 履歴取得
export const fetchSettingsApi = async () => {
  const res = await fetch(`${BASE_URL}/settings`);
  return res.json();
};

// 保存
export const saveSettingApi = async (data) => {
  return fetch(`${BASE_URL}/save`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

// 更新
export const updateSettingApi = async (id, data) => {
  return fetch(`${BASE_URL}/settings/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });
};

// 削除
export const deleteSettingApi = async (id) => {
  return fetch(`${BASE_URL}/settings/${id}`, {
    method: "DELETE"
  });
};

// 履歴取得
export const fetchRingByItemApi = async (item) => {
  const query = new URLSearchParams({
    count: item.count,
    radius: item.radius,
    ring_radius: item.ring_radius,
    color: item.color
  });

  const res = await fetch(`http://127.0.0.1:8000/ring?${query}`);
  return res.text();
};