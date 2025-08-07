async function extractSource() {
  const url = document.getElementById("urlInput").value;
  const proxy = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;

  try {
    const res = await fetch(proxy);
    const data = await res.json();
    document.getElementById("htmlResult").textContent = data.contents;
  } catch (err) {
    document.getElementById("htmlResult").textContent = "Failed to fetch source code.";
  }
}