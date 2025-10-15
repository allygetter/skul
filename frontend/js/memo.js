const API_URL = "http://localhost:5000/api/memos";
const memoList = document.getElementById("memoList");

async function loadMemos() {
  const res = await fetch(API_URL);
  const memos = await res.json();
  memoList.innerHTML = memos
    .map(
      (m) => `
      <article>
        <h3>${m.title}</h3>
        <p>${m.description || ""}</p>
        <a href="http://localhost:5000${m.fileUrl}" target="_blank" class="btn">Download</a>
        <small>Uploaded by ${m.uploadedBy || "Admin"} on ${new Date(
        m.uploadedAt
      ).toLocaleDateString()}</small>
      </article>
    `
    )
    .join("");
}

loadMemos();
