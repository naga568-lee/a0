const statusCards = [
  {
    element: document.querySelector("#pump-card"),
    activeLabel: "ON",
    inactiveLabel: "OFF"
  },
  {
    element: document.querySelector("#irrigation-card"),
    activeLabel: "Required",
    inactiveLabel: "Not Required"
  }
];

statusCards.forEach(({ element, activeLabel, inactiveLabel }) => {
  element.addEventListener("click", () => {
    const active = element.getAttribute("aria-pressed") !== "true";
    element.setAttribute("aria-pressed", String(active));
    element.classList.toggle("is-active", active);
    element.querySelector(".status-value").textContent = active ? activeLabel : inactiveLabel;
    element.querySelector(".status-note span").textContent = active ? "Active" : "Inactive";
  });
});

const updatedTime = document.querySelector("#updated-time");

function refreshSensorReadings() {
  const readings = [
    { key: "temperature", value: 63, reading: "31.3", unit: "°C" },
    { key: "humidity", value: 69, reading: "68.5", unit: "%" },
    { key: "soil", value: 75, reading: "75.0", unit: "%" },
    { key: "rain", value: 28, reading: "28.0", unit: "%" }
  ];

  readings.forEach(({ key, value, reading, unit }) => {
    const card = document.querySelector(`[data-sensor="${key}"]`);
    const variation = Math.round((Math.random() * 4) - 2);
    const currentValue = Math.max(0, Math.min(100, value + variation));
    const gauge = card.querySelector(".gauge");
    gauge.style.setProperty("--value", currentValue);
    gauge.setAttribute("aria-label", `${card.querySelector("h3").textContent} ${currentValue}%`);
    gauge.querySelector(".gauge-value").textContent = `${currentValue}%`;
    card.querySelector(".sensor-reading").innerHTML = `${reading}<small>${unit}</small>`;
  });

  updatedTime.textContent = `更新於 ${new Intl.DateTimeFormat("zh-TW", {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date())}`;
}

window.setInterval(refreshSensorReadings, 5000);
