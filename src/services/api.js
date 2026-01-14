import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

// TEMP user IDs (until auth exists)
const USER_ID = "USER_ID_1";
const OTHER_USER_ID = "USER_ID_2";

// 1️⃣ Upload CSV
export async function uploadCSV(file) {
  const formData = new FormData();
  formData.append("file", file);

  const res = await axios.post(
    `${BASE_URL}/users/${USER_ID}/upload-history`,
    formData
  );

  return res.data;
}

// 2️⃣ Find match
export async function findMatch() {
  const res = await axios.get(
    `${BASE_URL}/users/compare/${USER_ID}/${OTHER_USER_ID}`
  );

  return res.data;
}
