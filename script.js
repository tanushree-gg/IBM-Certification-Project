const form = document.getElementById("recommendation-form");
const nameInput = document.getElementById("rec-name");
const messageInput = document.getElementById("rec-message");
const list = document.getElementById("recommendation-list");
const emptyNote = document.getElementById("empty-note");
const thanks = document.getElementById("thanks");

function buildRecommendation(message, name) {
  const card = document.createElement("blockquote");
  card.className = "recommendation";

  // textContent (not innerHTML) so visitors can't inject HTML or scripts
  const text = document.createElement("p");
  text.textContent = `\u201C${message}\u201D`;
  card.appendChild(text);

  const author = document.createElement("footer");
  author.textContent = `\u2014 ${name || "Anonymous"}`;
  card.appendChild(author);

  return card;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const message = messageInput.value.trim();
  if (!message) {
    messageInput.focus();
    return;
  }

  emptyNote?.remove();
  list.appendChild(buildRecommendation(message, nameInput.value.trim()));
  form.reset();
  thanks.showModal();
});

document.getElementById("thanks-close").addEventListener("click", () => thanks.close());
