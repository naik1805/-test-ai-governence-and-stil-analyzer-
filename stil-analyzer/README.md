# Semiconductor STIL Analyzer & Engineering Dashboard

An interactive, premium engineering dashboard designed to parse, analyze, and visualize scan test and boundary scan architectures defined in Standard Test Interface Language (STIL - IEEE 1450) files.

---

## 🌟 Key Features

### 📊 1. STIL Summary Table & Metadata (Task 1 & 3)
- **Automatic STIL Parsing**: Extracts total patterns, test types (EDT Scan, Full Scan, JTAG BIST Scan), clock domains, boundary signals, and scan chain configurations.
- **Detailed Scan Metrics**: Calculates series/parallel connectivity, total flip-flops, and scan lengths.
- **Architecture Extraction**: Identifies JTAG TAP Controllers, EDT compression logic, and clock domains.

### 🔌 2. Scan Architecture Block Diagram (Task 2)
- **Dynamic SVG Generator**: Renders a live, responsive block diagram showing boundary inputs, TAP controllers, EDT decompressors, scan chains, compactors, and output channels.
- **Live Signal Flow Animation**: Animates signal shifts and pulses during simulation cycles.
- **Interactive Nodes**: Provides context-aware tooltips explaining the function of each logic block.

### 🧬 3. Scan Chain Physical Layout
- **Physical Cell Grid**: Draws every individual scan cell (flip-flop) in the design, grouped by chain.
- **Interactive Inspection**: Hover to inspect the cell’s hierarchical path (e.g. `U_core/reg_c0_ff12`) and current state.
- **Direct Selection**: Click any cell to target it for fault injection.

### 🛠️ 4. Stuck-At Fault Injection Simulator (Bonus Task)
- **Grounded/Shorted Defect Emulation**: Inject Stuck-At-0 (SA0) or Stuck-At-1 (SA1) faults on any scan cell.
- **Shift-Register Simulation Engine**: Implements cycle-by-cycle clock transitions. Inputs propagate through the chain registers while respects stuck-at constraints.
- **Interactive Speed Controls**: Execute tests in slow-motion, normal speed, or hyper-speed.

### 📟 5. Tester Fail Log Terminal (Bonus Task)
- **ATE-Compliant Log Outputs**: Simulates test patterns and writes realistic fail cycles:
  `Fail pattern 5, chain chain_0, cell 14 (shift cycle 7), expected 0, got 1`
- **Back-Trace Fault Localization**: Traces the output failure back to the root cause coordinate and identifies the exact failing hierarchical node path with high confidence.

### 🔥 6. Fault Heat Map (Bonus Task)
- **Spatial Failure Distribution**: Compiles simulation runs to color-code flip-flops by failure probability.
- **Defect Visualizer**: Quickly pinpoints hot-spots or regions prone to routing shorts.

---

## 🚀 How to Run Locally

### Option A: Node.js Server (Recommended - Full Governance API support)
Navigate to the directory and start the native Node.js server (this enables the dynamic AI Governance editor tracking panel):
```bash
node server.js
```
Then, open your browser and navigate to:
[http://localhost:8000](http://localhost:8000)

### Option B: Python Web Server (Static UI only)
If you run a basic static server, the UI will work but the AI Governance tab will show an connection error:
```bash
python -m http.server 8000
```
Open [http://localhost:8000](http://localhost:8000).

---

## 🛠️ Technical Details

### The Parsing Engine
The parser runs in pure JavaScript using a lexer/regex network. It cleans comments first and extracts:
- `Signals` block: Differentiates scan clock, JTAG signals (`TCK`, `TMS`, `TDI`, `TDO`), EDT channels, and control pins.
- `ScanStructures` block: Scans for `ScanChain` definitions, extracting input/output ports and cell counts.
- `Pattern` blocks: Reads vectors to determine pattern counts and test procedures.

### The Simulation Engine
The simulator models a true shift register logic:
$$\text{Reg}_c[i](t) = \text{Reg}_c[i-1](t-1)$$
$$\text{Reg}_c[0](t) = \text{ScanIn}_c(t)$$
If a cell $j$ in chain $c$ is stuck-at $X$:
$$\text{Reg}_c[j](t) = X \quad \forall t$$
The output is read at cycle $t$ from the last register:
$$\text{ScanOut}_c(t) = \text{Reg}_c[L-1](t)$$
This actual hardware-logical emulation ensures that the simulator mimics a physical chip tester.
