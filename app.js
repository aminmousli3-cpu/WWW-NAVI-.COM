let articles = JSON.parse(localStorage.getItem("articles")) || [];

function render() {
  const list = document.getElementById("list");
  list.innerHTML = "";

  articles.forEach((a, index) => {
    list.innerHTML += `
      <div class="article">
        <h3>${a.title}</h3>
        <p>${a.content}</p>
        <button onclick="deleteArticle(${index})">حذف</button>
      </div>
    `;
  });
}

function addArticle() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  if (!title || !content) return alert("املأ جميع الحقول");

  articles.push({ title, content });
  localStorage.setItem("articles", JSON.stringify(articles));

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";

  render();
}

function deleteArticle(index) {
  articles.splice(index, 1);
  localStorage.setItem("articles", JSON.stringify(articles));
  render();
}

render();