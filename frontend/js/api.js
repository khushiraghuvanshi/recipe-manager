const API = "http://localhost:5000";

async function apiGet(url) {
  const res = await fetch(API + url);
  return res.json();
}

async function apiPost(url, data) {
  const res = await fetch(API + url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

async function apiPut(url, data) {
  const res = await fetch(API + url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}

async function apiDelete(url) {
  const res = await fetch(API + url, { method: "DELETE" });
  return res.json();
}
