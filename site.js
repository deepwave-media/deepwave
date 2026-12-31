const languages = document.querySelectorAll("[data-lang]");
const tabs = document.querySelectorAll("[data-screen]");
const frame = document.querySelector(".frame");
const img = frame.querySelector("img");
function show(tab) {
  for (const item of tabs) item.setAttribute("aria-pressed", item === tab);
  const lang = document.documentElement.lang;
  frame.href = img.src = tab.dataset.screen + "-" + lang + ".jpg";
  img.alt =
    "DeepWave — " + tab.querySelector("[lang=" + lang + "]").textContent;
}
function select(lang) {
  document.documentElement.lang = lang;
  for (const button of languages)
    button.setAttribute("aria-pressed", button.dataset.lang === lang);
  const heading = document
    .querySelector("h1 span[lang=" + lang + "]")
    .innerText.replace(/\s+/g, " ");
  document.title = "DeepWave 3.6.2 — " + heading;
  document.querySelector("meta[name=description]").content =
    document.querySelector(".hero p span[lang=" + lang + "]").textContent;
  document.querySelector('meta[property="og:description"]').content = heading;
  show(document.querySelector("[data-screen][aria-pressed=true]"));
}
for (const button of languages)
  button.onclick = () => {
    select(button.dataset.lang);
    try {
      localStorage.setItem("language", button.dataset.lang);
    } catch {}
  };
for (const tab of tabs) tab.onclick = () => show(tab);
try {
  if (localStorage.getItem("language") === "en") select("en");
} catch {}
