import React, { useState } from "react";
import { DataComponent, useDataApp } from "../../data-app-public.jsx";

const behaviors = ["foraging", "climbing", "eating", "running"];
const bands = [
  ["all", "Entire park", 1, 42], ["south", "South · 01–14", 1, 14],
  ["middle", "Middle · 15–28", 15, 28], ["north", "North · 29–42", 29, 42],
];
const shiftNames = { AM: "Morning", PM: "Afternoon" };
const formatter = new Intl.NumberFormat("en-US");
const titleCase = value => value[0].toUpperCase() + value.slice(1);
const percent = (part, whole) => whole ? 100 * part / whole : 0;
const count = (records, behavior) => records.reduce((sum, sighting) => sum + Number(sighting[behavior]), 0);

const center = { lon: -73.96544, lat: 40.78252 };
const projection = { units: 8000, longitudeFactor: Math.cos(center.lat * Math.PI / 180) };
function project(record) {
  return [144 + (record.longitude - center.lon) * projection.units * projection.longitudeFactor,
    153 - (record.latitude - center.lat) * projection.units];
}

function Print({ shift, records, behavior }) {
  const highlighted = records.filter(row => row[behavior]);
  const muted = records.filter(row => !row[behavior]);
  const rate = percent(highlighted.length, records.length).toFixed(1);
  function impression(row, index) {
    const [cx, cy] = project(row);
    return <circle key={index} cx={cx} cy={cy} r={row[behavior] ? 1.82 : 1.30} />;
  }
  return <article className="park-print" aria-label={shiftNames[shift]}>
    <div className="print-heading"><h3>{shiftNames[shift]}</h3><span className="print-rate" data-share={shift}>{rate}<small>%</small></span></div>
    <svg className="park-plate" viewBox="0 0 288 310" role="img" aria-label={shiftNames[shift]+": "+highlighted.length+" of "+records.length+" sightings recorded "+behavior+"."}>
      <g className="map-guides" aria-hidden="true">
        <path d="M10 20v-9m0 0-2 3m2-3 2 3 M201 293v3h72v-3" /><text x="10" y="34" textAnchor="middle">N</text><text x="237" y="284" textAnchor="middle">1 km</text>
      </g>
      <g className="map-other">{muted.map(impression)}</g>
      <g className="map-selected">{highlighted.map(impression)}</g>
    </svg>
    <div className="print-count"><span>{formatter.format(highlighted.length)} of {formatter.format(records.length)} sightings</span></div>
  </article>;
}

export function DashboardContent() {
  const { reviewedRows } = useDataApp();
  const records = reviewedRows("sightings");
  const [behavior, setBehavior] = useState("foraging");
  const [area, setArea] = useState("all");
  const currentBand = bands.find(([id]) => id === area);
  const scoped = records.filter(row => {
    const number = Number.parseInt(row.hectare, 10);
    return number >= currentBand[2] && number <= currentBand[3];
  });
  const shifts = Object.fromEntries(["AM", "PM"].map(shift => [shift, scoped.filter(row => row.shift === shift)]));
  const rates = behaviors.map(name => ({
    name,
    AM: percent(count(shifts.AM, name), shifts.AM.length),
    PM: percent(count(shifts.PM, name), shifts.PM.length),
  }));
  const selected = rates.find(item => item.name === behavior);
  const difference = selected.PM - selected.AM;
  const scopeName = area === "all" ? "Across the park" : "In the "+area+" band";
  const readout = scopeName+", "+behavior+" appeared "+Math.abs(difference).toFixed(1)+" percentage points more often in "+(difference >= 0 ? "afternoon" : "morning")+" sightings.";

  return <div className="park-book">
    <div className="park-mast"><a href="../../">Ink &amp; Motion</a><span>New York City &nbsp; / &nbsp; October 2018</span></div>
    <div className="park-grid">
      <section className="park-opening">
        <p className="park-eyebrow">Central Park Squirrel Census</p>
        <h1>A park in<br/><em>two shifts.</em></h1>
        <p className="park-intro">Where did observers see squirrels {behavior}? Each ink point places one sighting back in the park.</p>
        <div className="park-controls">
          <label htmlFor="park-behavior">Behavior</label>
          <select id="park-behavior" value={behavior} onChange={event => setBehavior(event.target.value)}>{behaviors.map(name => <option key={name} value={name}>{titleCase(name)}</option>)}</select>
          <label htmlFor="park-band">Survey band</label>
          <select id="park-band" value={area} onChange={event => setArea(event.target.value)}>{bands.map(([id, label]) => <option key={id} value={id}>{label}</option>)}</select>
          <button type="button" className="park-reset" disabled={area==="all" && behavior==="foraging"} onClick={() => {setArea("all"); setBehavior("foraging");}}>Reset view</button>
        </div>
      </section>
      <DataComponent id="park-map" queryId="sightings" kind="custom" variant="plain" className="park-map" showHeading={false} showActions={false} title="Sighting prints" sourceRows={scoped} displayRows={scoped}>
        <div className="park-map-header"><h2>{titleCase(behavior)} sightings</h2><div className="park-key"><span className="colored">Recorded</span><span>Other sightings</span></div></div>
        <div className="park-pair">{["AM","PM"].map(shift => <Print key={shift} shift={shift} records={shifts[shift]} behavior={behavior}/>)}</div>
        <p className="park-reading" role="status" aria-live="polite">{readout}</p>
      </DataComponent>
    </div>
    <DataComponent id="rates" queryId="sightings" kind="custom" variant="plain" className="park-rates" showHeading={false} showActions={false} title="All behavior shares" sourceRows={scoped} displayRows={rates}>
      <div className="rates-intro"><p className="park-eyebrow">Field notes</p><h2>Four ways of passing time.</h2><p>Share of each shift’s sightings with a recorded behavior. One sighting can appear in several rows.</p></div>
      <table aria-label="Behavior shares by shift in the selected survey band"><thead><tr><th>Behavior</th><th>Morning</th><th>Afternoon</th></tr></thead><tbody>{rates.map(item => <tr key={item.name} className={item.name === behavior ? "is-current":""}><th scope="row">{titleCase(item.name)}</th>{["AM","PM"].map(shift => <td key={shift}>{item[shift].toFixed(1)}%</td>)}</tr>)}</tbody></table>
    </DataComponent>
    <footer className="park-foot"><p>The Squirrel Census recorded 3,023 sightings on 11 days in October 2018. Volunteer coverage varied by place and shift. These shares describe their observations.</p><div><a href="sightings.csv" download>Download sightings (CSV)</a><a href="https://data.cityofnewyork.us/d/vfnx-vebw">NYC Open Data ↗</a><a href="https://github.com/Yuchi-Wang02/ink-and-motion/blob/main/docs/applications/dashboard/notes.md">Study notes</a></div></footer>
  </div>;
}
