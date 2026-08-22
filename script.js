import { pins, groups, pinSummary } from "./data/pins.js";

const features = {
  fpga: {
    index: "01 / 07",
    kicker: "COMPUTE FABRIC · U1",
    title: "Intel Stratix V GS",
    copy: "DSP-optimized 5SGSKF40I3LNAC FPGA. The production part exposes hardened PCIe and high-speed transceiver blocks around a large programmable fabric.",
    stats: [["PART", "5SGSKF40I3LNAC"], ["CLASS", "Stratix V GS"]],
    balloon: "One Stratix V GS FPGA sits below the central heatsink and terminates the board's host, memory, and serial interfaces.",
    chips: ["1 × 5SGSKF40I3LNAC", "40 nm", "DSP-oriented GS"],
    connection: "PCIe HIP0/HIP1 · DDR3L interface · QSFP transceivers",
  },
  qsfp: {
    index: "02 / 07",
    kicker: "NETWORK EDGE · XCVR1 + XCVR2",
    title: "Dual 40G QSFP+",
    copy: "Two SFF-8636 cages expose four transmit and four receive serial lanes each. Separate 2.5 V I²C buses handle module management at the usual inserted-module address of 0x50.",
    stats: [["CAGES", "2 × QSFP+"], ["LANES", "4 TX + 4 RX each"]],
    balloon: "Two QSFP+ cages each expose four transmit and four receive serial lanes plus module-control signals.",
    chips: ["2 × SFF-8636 cages", "8 TX + 8 RX", "40 GbE class"],
    connection: "FPGA transceiver banks · 2 × 2.5 V management I²C",
  },
  memory: {
    index: "03 / 07",
    kicker: "LOCAL MEMORY · U46—U64",
    title: "4.5 GiB DDR3L",
    copy: "Nine SK hynix 4-Gbit ×8 devices create a 4.5 GiB physical memory array. The interface is 64 data bits plus an eight-bit ECC byte on a 1.35 V SSTL bus.",
    stats: [["DEVICES", "9 × H5TC4G83BFR"], ["BUS", "64-bit + ECC"]],
    balloon: "Nine 4-Gbit ×8 DDR3L ICs form one 72-bit channel: 64 data bits plus an 8-bit ECC byte.",
    chips: ["9 × H5TC4G83BFR", "4.5 GiB physical", "1.35 V SSTL"],
    connection: "FPGA external-memory interface · 64 DQ + 8 ECC DQ",
  },
  pcie: {
    index: "04 / 07",
    kicker: "HOST INTERFACE · J4",
    title: "PCIe Gen3 · 2× ×8",
    copy: "One physical ×16 edge connector is logically bifurcated into two independent ×8 links, each routed to a hardened PCIe block. Host ×8/×8 bifurcation is required to expose both.",
    stats: [["RAW LINK", "16 × 8.0 GT/s"], ["TOPOLOGY", "HIP0 ×8 + HIP1 ×8"]],
    balloon: "The physical ×16 edge is split into two independent Gen3 ×8 endpoints. The host must support ×8/×8 bifurcation.",
    chips: ["2 × PCIe Gen3 ×8", "8.0 GT/s per lane", "×16 physical edge"],
    connection: "FPGA hardened PCIe blocks HIP0 + HIP1 · host root complex",
  },
  clock: {
    index: "05 / 07",
    kicker: "TIMING FABRIC · OSC2 + OSC3",
    title: "Fixed + programmable clocks",
    copy: "A 125 MHz oscillator and an IDT8N4Q001 quad-frequency programmable XO serve memory, PCIe, and serial domains. The community BOM records a 644.53125 MHz programmable default.",
    stats: [["FIXED", "125 MHz"], ["XO I²C", "0x6E"]],
    balloon: "Fixed and programmable oscillators provide reference clocks for the FPGA memory, PCIe, and serial domains.",
    chips: ["1 × 125 MHz XO", "1 × IDT8N4Q001", "I²C 0x6E"],
    connection: "FPGA clock inputs · DDR3L · PCIe · serial transceivers",
  },
  manage: {
    index: "06 / 07",
    kicker: "SERVICE PLANE · U3 / CN1 / J5",
    title: "USB, JTAG & I²C",
    copy: "The on-board FT232H supports community Quartus programming bridges. Dedicated headers and four documented I²C domains cover clocking, both QSFP cages, and board monitoring.",
    stats: [["USB BRIDGE", "FTDI FT232H"], ["I²C DOMAINS", "4"]],
    balloon: "The service plane combines the FT232H programming bridge, JTAG headers, and the board-control I²C buses.",
    chips: ["1 × FT232H", "JTAG headers", "4 × I²C domains"],
    connection: "Quartus host · FPGA JTAG · clocks · QSFP · power monitor",
  },
  power: {
    index: "07 / 07",
    kicker: "POWER TREE · PU1—PU17",
    title: "Monitored multi-rail power",
    copy: "Intel Enpirion regulators generate the FPGA and I/O rails from the PCIe supply. A hot-swap controller and INA219 power monitor support controlled startup and telemetry.",
    stats: [["MONITOR", "INA219 · 0x41"], ["INPUT", "PCIe 12 V"]],
    balloon: "The PCIe 12 V input feeds hot-swap control and local regulators for the FPGA core, transceiver, memory, and I/O rails.",
    chips: ["INA219 monitor", "I²C 0x41", "PCIe 12 V input"],
    connection: "Hot-swap controller · Enpirion regulators · FPGA rail tree",
  },
};

const featureIndex = document.querySelector("#feature-index");
const featureKicker = document.querySelector("#feature-kicker");
const featureTitle = document.querySelector("#feature-title");
const featureCopy = document.querySelector("#feature-copy");
const featureStats = document.querySelector("#feature-stats");
const hotspots = [...document.querySelectorAll(".hotspot")];
const boardStage = document.querySelector(".board-stage");
const featureBalloon = document.querySelector("#feature-balloon");
const balloonKicker = document.querySelector("#balloon-kicker");
const balloonTitle = document.querySelector("#balloon-title");
const balloonCopy = document.querySelector("#balloon-copy");
const balloonChips = document.querySelector("#balloon-chips");
const balloonConnection = document.querySelector("#balloon-connection");
const balloonClose = document.querySelector(".feature-balloon-close");

function selectFeature(key) {
  const feature = features[key];
  if (!feature) return;

  hotspots.forEach((hotspot) => {
    const active = hotspot.dataset.feature === key;
    hotspot.classList.toggle("is-active", active);
    hotspot.setAttribute("aria-pressed", String(active));
  });

  featureIndex.textContent = feature.index;
  featureKicker.textContent = feature.kicker;
  featureTitle.textContent = feature.title;
  featureCopy.textContent = feature.copy;
  featureStats.replaceChildren(...feature.stats.map(([term, value]) => {
    const item = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = term;
    dd.textContent = value;
    item.append(dt, dd);
    return item;
  }));
}

function showFeatureBalloon(hotspot) {
  const feature = features[hotspot.dataset.feature];
  const x = Number.parseFloat(hotspot.style.getPropertyValue("--x"));
  const y = Number.parseFloat(hotspot.style.getPropertyValue("--y"));

  balloonKicker.textContent = feature.kicker;
  balloonTitle.textContent = feature.title;
  balloonCopy.textContent = feature.balloon;
  balloonConnection.textContent = feature.connection;
  balloonChips.replaceChildren(...feature.chips.map((label) => {
    const chip = document.createElement("li");
    chip.textContent = label;
    return chip;
  }));

  featureBalloon.style.setProperty("--bubble-x", `${x}%`);
  featureBalloon.style.setProperty("--bubble-y", `${y}%`);
  featureBalloon.classList.toggle("is-left", x > 62);
  featureBalloon.classList.toggle("is-below", y < 22);
  featureBalloon.classList.toggle("is-above", y > 78);
  featureBalloon.hidden = false;
}

function hideFeatureBalloon() {
  featureBalloon.hidden = true;
}

hotspots.forEach((hotspot) => {
  hotspot.setAttribute("aria-controls", "feature-balloon");
  const activate = () => {
    selectFeature(hotspot.dataset.feature);
    showFeatureBalloon(hotspot);
  };
  hotspot.addEventListener("mouseenter", activate);
  hotspot.addEventListener("focus", activate);
  hotspot.addEventListener("click", activate);
});

balloonClose.addEventListener("click", hideFeatureBalloon);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") hideFeatureBalloon();
});

const coordinates = document.querySelector(".scope-coordinates");
boardStage.addEventListener("pointermove", (event) => {
  const bounds = boardStage.getBoundingClientRect();
  const positionX = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
  const positionY = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
  const x = Math.round(positionX * 9999);
  const y = Math.round(positionY * 9999);
  coordinates.textContent = `X: ${String(x).padStart(4, "0")}  Y: ${String(y).padStart(4, "0")}`;

  if (event.pointerType !== "touch" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    boardStage.style.setProperty("--tilt-x", `${((.5 - positionY) * 3.5).toFixed(2)}deg`);
    boardStage.style.setProperty("--tilt-y", `${((positionX - .5) * 4.5).toFixed(2)}deg`);
    boardStage.style.setProperty("--glow-x", `${(positionX * 100).toFixed(1)}%`);
    boardStage.style.setProperty("--glow-y", `${(positionY * 100).toFixed(1)}%`);
  }
});

boardStage.addEventListener("pointerleave", () => {
  boardStage.style.setProperty("--tilt-x", "0deg");
  boardStage.style.setProperty("--tilt-y", "0deg");
  boardStage.style.setProperty("--glow-x", "50%");
  boardStage.style.setProperty("--glow-y", "50%");
  coordinates.textContent = "X: 0000  Y: 0000";
});

const searchInput = document.querySelector("#pin-search");
const groupFilter = document.querySelector("#group-filter");
const standardFilter = document.querySelector("#standard-filter");
const clearFilters = document.querySelector("#clear-filters");
const pinTableBody = document.querySelector("#pin-table-body");
const pinCount = document.querySelector("#pin-count");

groups.slice(1).forEach((group) => {
  const option = document.createElement("option");
  option.value = group;
  option.textContent = group;
  groupFilter.append(option);
});

function statusLabel(status) {
  return status === "reference-commented" ? "Reference-commented" : "Active QSF";
}

function renderPins() {
  const query = searchInput.value.trim().toLowerCase();
  const group = groupFilter.value;
  const standard = standardFilter.value;
  const visible = pins.filter((pin) => {
    const searchable = `${pin.group} ${pin.signal} ${pin.pin} ${pin.connection} ${pin.notes}`.toLowerCase();
    return (!query || searchable.includes(query))
      && (group === "All" || pin.group === group)
      && (standard === "All" || pin.standard === standard);
  });

  const fragment = document.createDocumentFragment();
  visible.forEach((pin) => {
    const row = document.createElement("tr");
    [pin.group, pin.signal, pin.pin, pin.direction, pin.standard, pin.voltage, pin.connection].forEach((value) => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.append(cell);
    });
    const statusCell = document.createElement("td");
    const status = document.createElement("span");
    status.className = `row-status${pin.status === "reference-commented" ? " is-commented" : ""}`;
    status.textContent = statusLabel(pin.status);
    statusCell.append(status);
    row.append(statusCell);
    fragment.append(row);
  });

  if (!visible.length) {
    const row = document.createElement("tr");
    row.className = "empty-row";
    const cell = document.createElement("td");
    cell.colSpan = 8;
    cell.textContent = "No assignments match. Clear the filters to restore the full pin map.";
    row.append(cell);
    fragment.append(row);
  }

  pinTableBody.replaceChildren(fragment);
  pinCount.textContent = `${visible.length} / ${pinSummary.assignments} documented signal assignments`;
}

[searchInput, groupFilter, standardFilter].forEach((control) => {
  control.addEventListener(control === searchInput ? "input" : "change", renderPins);
});

clearFilters.addEventListener("click", () => {
  searchInput.value = "";
  groupFilter.value = "All";
  standardFilter.value = "All";
  renderPins();
  searchInput.focus();
});

document.querySelectorAll("[data-pin-group]").forEach((button) => {
  button.addEventListener("click", () => {
    groupFilter.value = button.dataset.pinGroup;
    renderPins();
    searchInput.focus({ preventScroll: true });
    document.querySelector(".pin-toolbar").scrollIntoView({ block: "center" });
  });
});

renderPins();
