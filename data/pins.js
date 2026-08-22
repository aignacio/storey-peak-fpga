const pair = (group, prefix, pinsP, pinsN, direction, connection, status = "active") =>
  pinsP.map((pin, lane) => ({
    group,
    signal: `${prefix}[${lane}]`,
    pin: `${pin} / ${pinsN[lane]}`,
    direction,
    standard: "1.5-V PCML",
    voltage: "1.5 V",
    connection,
    status,
    notes: "Differential P / N package pins",
  }));

const pcie1RxP = ["AV2", "AT2", "AP2", "AM2", "AH2", "AF2", "AD2", "AB2"];
const pcie1RxN = ["AV1", "AT1", "AP1", "AM1", "AH1", "AF1", "AD1", "AB1"];
const pcie1TxP = ["AU4", "AR4", "AN4", "AL4", "AG4", "AE4", "AC4", "AA4"];
const pcie1TxN = ["AU3", "AR3", "AN3", "AL3", "AG3", "AE3", "AC3", "AA3"];
const pcie2RxP = ["AV38", "AT38", "AP38", "AM38", "AH38", "AF38", "AD38", "AB38"];
const pcie2RxN = ["AV39", "AT39", "AP39", "AM39", "AH39", "AF39", "AD39", "AB39"];
const pcie2TxP = ["AU36", "AR36", "AN36", "AL36", "AG36", "AE36", "AC36", "AA36"];
const pcie2TxN = ["AU37", "AR37", "AN37", "AL37", "AG37", "AE37", "AC37", "AA37"];

const qsfp0TxP = ["U4", "R4", "N4", "L4"];
const qsfp0TxN = ["U3", "R3", "N3", "L3"];
const qsfp0RxP = ["V2", "T2", "P2", "M2"];
const qsfp0RxN = ["V1", "T1", "P1", "M1"];
const qsfp1TxP = ["J4", "G4", "E4", "C4"];
const qsfp1TxN = ["J3", "G3", "E3", "C3"];
const qsfp1RxP = ["K2", "H2", "F2", "D2"];
const qsfp1RxN = ["K1", "H1", "F1", "D1"];

const ddrDqPins = [
  "R32", "P32", "M33", "T31", "N34", "P34", "L34", "L33",
  "F32", "G33", "G32", "K33", "J33", "G34", "K34", "J34",
  "D33", "C33", "B32", "A32", "A34", "A35", "A36", "A37",
  "G31", "H31", "E31", "F30", "C30", "D30", "A31", "B31",
  "E28", "H28", "G28", "C28", "B28", "A28", "B29", "A29",
  "G26", "F26", "H26", "D27", "B26", "A26", "C26", "C27",
  "G24", "F24", "G25", "D24", "C24", "C25", "B25", "A25",
  "H23", "G23", "H22", "C22", "B22", "A22", "B23", "A23",
  "F20", "E20", "G20", "C20", "C21", "E21", "B20", "A20",
];

const ddrDqsP = ["N32", "F33", "E34", "D31", "H29", "G27", "E24", "F23", "G21"];
const ddrDqsN = ["M32", "E33", "D34", "C31", "G29", "F27", "E25", "E23", "F21"];
const ddrDm = ["N33", "H34", "C34", "E30", "D28", "E27", "D25", "D22", "D21"];
const ddrAddress = ["J27", "J21", "J29", "L28", "P26", "M26", "N25", "P25", "N22", "N26", "K27", "L27", "N27", "M27", "N21", "K28"];

const ddrRows = [
  ...ddrDqPins.map((pin, bit) => ({
    group: "DDR3L",
    signal: `memory_mem_dq[${bit}]`,
    pin,
    direction: "Bidir",
    standard: "SSTL-135",
    voltage: "1.35 V",
    connection: `DDR3L data bit ${bit} · byte lane ${Math.floor(bit / 8)}`,
    status: "active",
    notes: "40 Ω calibrated input/output termination",
  })),
  ...ddrDqsP.map((pin, lane) => ({
    group: "DDR3L",
    signal: `memory_mem_dqs[${lane}]`,
    pin: `${pin} / ${ddrDqsN[lane]}`,
    direction: "Bidir",
    standard: "Differential SSTL-135",
    voltage: "1.35 V",
    connection: `DDR3L byte lane ${lane} strobe`,
    status: "active",
    notes: "Differential P / N package pins",
  })),
  ...ddrDm.map((pin, lane) => ({
    group: "DDR3L",
    signal: `memory_mem_dm[${lane}]`,
    pin,
    direction: "Output",
    standard: "SSTL-135",
    voltage: "1.35 V",
    connection: `DDR3L byte mask ${lane}`,
    status: "active",
    notes: "Series 40 Ω calibrated termination",
  })),
  ...ddrAddress.map((pin, bit) => ({
    group: "DDR3L",
    signal: `memory_mem_a[${bit}]`,
    pin,
    direction: "Output",
    standard: "SSTL-135",
    voltage: "1.35 V",
    connection: `DDR3L address bit ${bit}`,
    status: "active",
    notes: "On-board memory only",
  })),
  ...[
    ["memory_mem_ba[0]", "J28", "Bank address 0"],
    ["memory_mem_ba[1]", "K21", "Bank address 1"],
    ["memory_mem_ba[2]", "L26", "Bank address 2"],
    ["memory_mem_cas_n[0]", "L24", "Column address strobe"],
    ["memory_mem_ck[0]", "J23 / J24", "Differential DDR clock P / N"],
    ["memory_mem_cke[0]", "K24", "Clock enable"],
    ["memory_mem_cs_n[0]", "N23", "Chip select"],
    ["memory_mem_odt[0]", "M21", "On-die termination control"],
    ["memory_mem_ras_n[0]", "L21", "Row address strobe"],
    ["memory_mem_reset_n", "L20", "Memory reset"],
    ["memory_mem_we_n[0]", "P23", "Write enable"],
    ["oct_rzqin", "B34", "Calibration reference"],
  ].map(([signal, pin, connection]) => ({
    group: "DDR3L",
    signal,
    pin,
    direction: signal.includes("ck[") ? "Output" : signal === "oct_rzqin" ? "Input" : "Output",
    standard: signal.includes("ck[") ? "Differential SSTL-135" : "SSTL-135",
    voltage: "1.35 V",
    connection,
    status: "active",
    notes: "On-board memory only",
  })),
];

const managementRows = [
  ["Clocks", "CLK_125M", "M23", "Input", "SSTL-135", "1.35 V", "125 MHz board oscillator"],
  ["Clocks", "CLK_PCIE1", "AF6 / AF5", "Input", "HCSL", "Differential", "PCIe link 1 reference clock"],
  ["Clocks", "CLK_PCIE2", "AF34 / AF35", "Input", "HCSL", "Differential", "PCIe link 2 reference clock"],
  ["Clocks", "CLK_QSFP_OSC", "T7 / T6", "Input", "LVDS", "Differential", "QSFP programmable oscillator"],
  ["Management", "I2C_IDT_SCL", "N7", "Bidir", "2.5 V", "2.5 V", "Programmable oscillator I²C"],
  ["Management", "I2C_IDT_SDA", "P7", "Bidir", "2.5 V", "2.5 V", "Programmable oscillator I²C"],
  ["Management", "I2C_QSFP0_SCL", "AB24", "Bidir", "2.5 V", "2.5 V", "QSFP 0 management"],
  ["Management", "I2C_QSFP0_SDA", "AC24", "Bidir", "2.5 V", "2.5 V", "QSFP 0 management"],
  ["Management", "I2C_QSFP1_SCL", "AA25", "Bidir", "2.5 V", "2.5 V", "QSFP 1 management"],
  ["Management", "I2C_QSFP1_SDA", "AB25", "Bidir", "2.5 V", "2.5 V", "QSFP 1 management"],
  ["Management", "I2C_MON_SCL", "AW26", "Bidir", "2.5 V", "2.5 V", "Temperature/power monitor bus"],
  ["Management", "I2C_MON_SDA", "AV26", "Bidir", "2.5 V", "2.5 V", "Temperature/power monitor bus"],
  ...["A11", "A10", "B10", "C10", "C9", "C8", "B8", "A8"].map((pin, index) => [
    "LEDs", `LEDS[${index}]`, pin, "Output", "2.5 V", "2.5 V", `User/status LED ${index}`,
  ]),
].map(([group, signal, pin, direction, standard, voltage, connection]) => ({
  group, signal, pin, direction, standard, voltage, connection, status: "active", notes: "8 mA where specified",
}));

const pcieRows = [
  ...pair("PCIe 1", "PCIE1_SERIAL_RX", pcie1RxP, pcie1RxN, "Input", "PCIe x16 edge connector · logical link 1"),
  ...pair("PCIe 1", "PCIE1_SERIAL_TX", pcie1TxP, pcie1TxN, "Output", "PCIe x16 edge connector · logical link 1"),
  ...pair("PCIe 2", "PCIE2_SERIAL_RX", pcie2RxP, pcie2RxN, "Input", "PCIe x16 edge connector · logical link 2"),
  ...pair("PCIe 2", "PCIE2_SERIAL_TX", pcie2TxP, pcie2TxN, "Output", "PCIe x16 edge connector · logical link 2"),
  ["PCIe 1", "PCIE1_PERSTN", "AB28"],
  ["PCIe 2", "PCIE2_PERSTN", "AC28"],
].map((row) => Array.isArray(row) ? ({
  group: row[0], signal: row[1], pin: row[2], direction: "Input", standard: "2.5 V", voltage: "2.5 V",
  connection: "PCIe fundamental reset", status: "active", notes: "Active low",
}) : row);

const qsfpRows = [
  ...pair("QSFP 0", "XCVR_QSFP0_TX", qsfp0TxP, qsfp0TxN, "Output", "QSFP+ cage 0 · 4 serial lanes", "reference-commented"),
  ...pair("QSFP 0", "XCVR_QSFP0_RX", qsfp0RxP, qsfp0RxN, "Input", "QSFP+ cage 0 · 4 serial lanes", "reference-commented"),
  ...pair("QSFP 1", "XCVR_QSFP1_TX", qsfp1TxP, qsfp1TxN, "Output", "QSFP+ cage 1 · 4 serial lanes", "reference-commented"),
  ...pair("QSFP 1", "XCVR_QSFP1_RX", qsfp1RxP, qsfp1RxN, "Input", "QSFP+ cage 1 · 4 serial lanes", "reference-commented"),
];

export const pins = [...pcieRows, ...qsfpRows, ...managementRows, ...ddrRows];

export const groups = ["All", ...new Set(pins.map((pin) => pin.group))];

export const pinSummary = {
  assignments: pins.length,
  pcieLanes: 16,
  qsfpLanes: 8,
  memoryBits: 72,
  ledCount: 8,
};

