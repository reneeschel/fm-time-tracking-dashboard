const daily = document.getElementById('daily')
const weekly = document.getElementById('weekly')
const monthly = document.getElementById('monthly')


let data = [];

const prevLabel = {
    daily: "Yesterday",
    weekly: "Last Week",
    monthly: "Last Month",
};

function titleToKey(title) {
  return title.toLowerCase().replace(/\s+/g, "-"); // "Self Care" -> "self-care"
}

async function loadData() {
    const res = await fetch("./data.json"); 
    if (!res.ok) throw new Error("Could not load data.json");
    data = await res.json();
}

function render(timeframe) {
  // update numbers
  data.forEach((item) => {
    const key = titleToKey(item.title);
    const tf = item.timeframes?.[timeframe];
    if (!tf) return;

    const hoursEl = document.getElementById(`${key}-hours`);
    const totalEl = document.getElementById(`${key}-total`);

    if (hoursEl) hoursEl.textContent = `${tf.current}hrs`;
    if (totalEl) totalEl.textContent = `${prevLabel[timeframe]} - ${tf.previous}hrs`;
  });
}

function setActiveOption(timeframe) {
  // remove active from all
  ["daily", "weekly", "monthly"].forEach((id) => {
    document.getElementById(id)?.classList.remove("is-active");
  });

  // add active to selected
  document.getElementById(timeframe)?.classList.add("is-active");
}

function bindOptions() {
  ["daily", "weekly", "monthly"].forEach((timeframe) => {
    document.getElementById(timeframe)?.addEventListener("click", () => {
      setActiveOption(timeframe);
      render(timeframe);
    });
  });
}

(async function init() {
  await loadData();
  bindOptions();
  setActiveOption("weekly");
  render("weekly"); // default view
})().catch(console.error);