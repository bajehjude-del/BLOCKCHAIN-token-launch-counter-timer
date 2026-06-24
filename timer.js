const picker = document.getElementById("picker");
picker.value = new Date(Date.now() + 7 * 864e5).toISOString().slice(0,16);
let total = new Date(picker.value) - Date.now();
picker.onchange = () => total = new Date(picker.value) - Date.now();

setInterval(() => {
  const diff = new Date(picker.value) - Date.now();
  if (diff <= 0) return document.getElementById("launched").style.display = "block";
  const pad = n => String(n).padStart(2,"0");
  document.getElementById("d").textContent = pad(Math.floor(diff/864e5));
  document.getElementById("h").textContent = pad(Math.floor(diff/36e5)%24);
  document.getElementById("m").textContent = pad(Math.floor(diff/6e4)%60);
  document.getElementById("s").textContent = pad(Math.floor(diff/1e3)%60);
  document.getElementById("bar").style.width = ((total-diff)/total*100)+"%";
}, 1000);

function subscribe() {
  const el = document.getElementById("email");
  if (!el.value) return;
  document.getElementById("msg").textContent = "✓ Subscribed: " + el.value;
  console.log(el.value); el.value = "";
}