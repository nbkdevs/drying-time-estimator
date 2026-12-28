const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function run() {
  const out = $("results");
  let r;
  try {
    r = ToolA.estimateDryingTime({
      areaSqFt: Number($("area").value),
      lossClass: Number($("cls").value),
      waterCategory: Number($("cat").value),
      material: $("mat").value,
      relativeHumidityPct: Number($("rh").value),
      temperatureF: Number($("temp").value),
      setup: $("setup").value,
    });
  } catch (e) {
    out.innerHTML = '<div class="err">' + esc(e.message) + "</div>";
    return;
  }
  const risk = r.moldWindowRisk;
  out.innerHTML =
    '<div class="result-head"><div><div class="lbl">Estimated drying time</div><div class="big">' + r.estimatedDays.min + " – " + r.estimatedDays.max + ' <span style="font-size:16px;font-weight:600">days</span></div></div>' +
    '<span class="badge ' + (risk === "elevated" ? "high" : "moderate") + '">Mold window: ' + esc(risk) + "</span></div>" +
    '<div class="metrics">' +
      '<div class="metric"><strong>' + r.estimatedDays.mid + ' days</strong><span>Most likely duration</span></div>' +
      '<div class="metric"><strong>' + r.dailySchedule.length + '</strong><span>Daily check-ins planned</span></div>' +
      '<div class="metric"><strong>' + r.dailySchedule[r.dailySchedule.length - 1].targetIndoorRhPct + '%</strong><span>Final indoor RH target</span></div>' +
    "</div>" +
    '<h3 class="sec">Day-by-day drying plan</h3>' +
    '<table><thead><tr><th>Day</th><th class="num">Expected progress</th><th class="num">Target RH</th><th>Checkpoint</th></tr></thead><tbody>' +
    r.dailySchedule.map((d) => "<tr><td>Day " + d.day + '</td><td class="num">' + d.expectedProgressPct + '%</td><td class="num">' + d.targetIndoorRhPct + "%</td><td>" + esc(d.checkpoint) + "</td></tr>").join("") +
    "</tbody></table>" +
    (r.recommendations.length ? '<h3 class="sec">Recommendations</h3><ul class="list">' + r.recommendations.map((x) => "<li>" + esc(x) + "</li>").join("") + "</ul>" : "") +
    '<p class="disc">' + esc(r.disclaimer) + "</p>";
}
["area", "cls", "cat", "mat", "rh", "temp", "setup"].forEach((id) => { $(id).addEventListener("input", run); $(id).addEventListener("change", run); });
run();
