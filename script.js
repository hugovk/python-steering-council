function drawChart(rows) {
  // https://developers.google.com/chart/interactive/docs/gallery/timeline
  let container = document.getElementById("chart_div");
  let chart = new google.visualization.Timeline(container);
  let dataTable = new google.visualization.DataTable();
  dataTable.addColumn({ type: "string", id: "Name" });
  dataTable.addColumn({ type: "string", id: "Term" });
  dataTable.addColumn({ type: "date", id: "Start" });
  dataTable.addColumn({ type: "date", id: "End" });

  dataTable.addRows(rows);

  let options = {
    timeline: { colorByRowLabel: true },
  };

  chart.draw(dataTable, options);
}

// Size the chart so every row shows without an inner scrollbar
function drawFittedChart(rows) {
  const container = document.getElementById("chart_div");
  // One row per person (~41px each) plus the axis
  const people = new Set(rows.map((row) => row[0])).size;
  container.style.height = `${people * 41 + 60}px`;
  drawChart(rows);
  // Row height varies with fonts and browsers: if the timeline still
  // added an inner scrollbar, grow by the hidden amount and redraw
  const scroller = [...container.querySelectorAll("div")].find(
    (div) => div.style.overflowY === "scroll" && div.scrollHeight > div.clientHeight,
  );
  if (scroller) {
    const extra = scroller.scrollHeight - scroller.clientHeight;
    container.style.height = `${container.offsetHeight + extra + 10}px`;
    drawChart(rows);
  }
}
