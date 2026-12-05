(function () {
  var SKINS = [
    ["classic", "Classic · 经典"],
    ["dark", "Dark · 深夜科技"],
    ["clean", "Clean · 清爽极简"],
    ["journal", "Journal · 期刊经典"],
    ["forest", "Forest · 森林"]
  ];
  function apply(skin) {
    if (skin && skin !== "classic") document.documentElement.setAttribute("data-skin", skin);
    else document.documentElement.removeAttribute("data-skin");
  }
  function addPicker() {
    var links = document.querySelector(".topbar-links");
    if (!links || document.querySelector(".skin-picker")) return;
    var label = document.createElement("label");
    label.className = "skin-picker";
    label.innerHTML = '<span aria-hidden="true">🎨</span>';
    var sel = document.createElement("select");
    sel.setAttribute("aria-label", "Change site skin");
    var cur = localStorage.getItem("skin") || "classic";
    SKINS.forEach(function (s) {
      var o = document.createElement("option");
      o.value = s[0]; o.textContent = s[1]; if (s[0] === cur) o.selected = true; sel.appendChild(o);
    });
    sel.addEventListener("change", function () { localStorage.setItem("skin", sel.value); apply(sel.value); });
    label.appendChild(sel);
    links.appendChild(label);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addPicker); else addPicker();
})();
