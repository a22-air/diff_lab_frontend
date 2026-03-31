export const useDiff = () => {

  const fetchDiff = async (id1, id2) => {
    const res = await fetch(
      `http://127.0.0.1:8000/diff?id1=${id1}&id2=${id2}`
    );
    return await res.text();
  };

  const downloadExcel = (id1, id2) => {
    window.open(`/export?id1=${id1}&id2=${id2}`);
  };

  return { fetchDiff, downloadExcel };
};