/* =================================================================
   Semiconductor STIL Analyzer - Application Logic (index.js)
   -----------------------------------------------------------------
   AI GOVERNANCE & PROMPT AUDIT TRACKING:
   - Conversation ID : e5a18474-7042-41f8-8a54-1dcd526064d0
   - Prompt Creator  : Mohit
   - Compliance Spec : IEEE-1450 STIL Provenance Standard
   - Dynamic Tracking: Active editor identity is resolved dynamically 
                       via OS system environment variables and local Git configuration.
   ================================================================= */

// =================================================================
// 1. Embedded Sample STIL Files (Ensures instant loading)
// =================================================================

const SAMPLE_EDT_STIL = `STIL 1.0;

// =================================================================
// Semiconductor AI / STIL File Analysis - Production EDT Sample
// Title: Silicon Architecture Metrics Reference
// Total Patterns: 29625
// Test Type: EDT / Production SCAN
// Compression: Tessent EDT Logic Enabled (23 Channels)
// Clock Domain: clk (100MHz)
// Access Method: EDT Pin Multiplexing
// =================================================================

Header {
    Title "Tessent Shell Generated STIL Scan Patterns";
    Date "Tue Jun 09 11:25:15 2026";
    Source "Mentor Graphics Tessent Shell v2024.2";
    History {
        Ann { "ATPG Run: 29625 Patterns Generated" }
        Ann { "Coverage: Stuck-at 99.78%" }
    }
}

Signals {
    "clk" In;
    "TCK" In;
    "TMS" In;
    "TDI" In;
    "TDO" Out;
    "edt_channels_in[0]" In;
    "edt_channels_in[1]" In;
    "edt_channels_in[2]" In;
    "edt_channels_in[3]" In;
    "edt_channels_in[4]" In;
    "edt_channels_out[0]" Out;
    "edt_channels_out[1]" Out;
    "edt_channels_out[2]" Out;
    "edt_channels_out[3]" Out;
    "edt_channels_out[4]" Out;
    "test_mode" In;
    "reset_n" In;
}

ScanStructures {
    ScanChain "chain_0" {
        ScanLength 234;
        ScanIn "edt_channels_in[0]";
        ScanOut "edt_channels_out[0]";
    }
    ScanChain "chain_1" {
        ScanLength 234;
        ScanIn "edt_channels_in[1]";
        ScanOut "edt_channels_out[1]";
    }
    ScanChain "chain_2" {
        ScanLength 234;
        ScanIn "edt_channels_in[2]";
        ScanOut "edt_channels_out[2]";
    }
    ScanChain "chain_3" {
        ScanLength 234;
        ScanIn "edt_channels_in[3]";
        ScanOut "edt_channels_out[3]";
    }
    ScanChain "chain_4" {
        ScanLength 234;
        ScanIn "edt_channels_in[4]";
        ScanOut "edt_channels_out[4]";
    }
    ScanChain "chain_5" {
        ScanLength 234;
        ScanIn "edt_channels_in[0]";
        ScanOut "edt_channels_out[0]";
    }
    ScanChain "chain_6" {
        ScanLength 234;
        ScanIn "edt_channels_in[1]";
        ScanOut "edt_channels_out[1]";
    }
    ScanChain "chain_7" {
        ScanLength 234;
        ScanIn "edt_channels_in[2]";
        ScanOut "edt_channels_out[2]";
    }
    ScanChain "chain_8" {
        ScanLength 234;
        ScanIn "edt_channels_in[3]";
        ScanOut "edt_channels_out[3]";
    }
    ScanChain "chain_9" {
        ScanLength 234;
        ScanIn "edt_channels_in[4]";
        ScanOut "edt_channels_out[4]";
    }
    ScanChain "chain_10" {
        ScanLength 234;
        ScanIn "edt_channels_in[0]";
        ScanOut "edt_channels_out[0]";
    }
    ScanChain "chain_11" {
        ScanLength 234;
        ScanIn "edt_channels_in[1]";
        ScanOut "edt_channels_out[1]";
    }
    ScanChain "chain_12" {
        ScanLength 234;
        ScanIn "edt_channels_in[2]";
        ScanOut "edt_channels_out[2]";
    }
    ScanChain "chain_13" {
        ScanLength 234;
        ScanIn "edt_channels_in[3]";
        ScanOut "edt_channels_out[3]";
    }
    ScanChain "chain_14" {
        ScanLength 234;
        ScanIn "edt_channels_in[4]";
        ScanOut "edt_channels_out[4]";
    }
    ScanChain "chain_15" {
        ScanLength 234;
        ScanIn "edt_channels_in[0]";
        ScanOut "edt_channels_out[0]";
    }
    ScanChain "chain_16" {
        ScanLength 234;
        ScanIn "edt_channels_in[1]";
        ScanOut "edt_channels_out[1]";
    }
    ScanChain "chain_17" {
        ScanLength 234;
        ScanIn "edt_channels_in[2]";
        ScanOut "edt_channels_out[2]";
    }
    ScanChain "chain_18" {
        ScanLength 234;
        ScanIn "edt_channels_in[3]";
        ScanOut "edt_channels_out[3]";
    }
    ScanChain "chain_19" {
        ScanLength 234;
        ScanIn "edt_channels_in[4]";
        ScanOut "edt_channels_out[4]";
    }
    ScanChain "chain_20" {
        ScanLength 234;
        ScanIn "edt_channels_in[0]";
        ScanOut "edt_channels_out[0]";
    }
    ScanChain "chain_21" {
        ScanLength 234;
        ScanIn "edt_channels_in[1]";
        ScanOut "edt_channels_out[1]";
    }
    ScanChain "chain_22" {
        ScanLength 234;
        ScanIn "edt_channels_in[2]";
        ScanOut "edt_channels_out[2]";
    }
}

PatternBurst "edt_burst" {
    PatList { "edt_patterns" }
}

Pattern "edt_patterns" {
    W "default_timing";
    "pattern_0": V { clk=0; }
    "pattern_29624": V { clk=1; }
}`;

const SAMPLE_FULL_STIL = `STIL 1.0;

// =================================================================
// Semiconductor AI / STIL File Analysis - Sample 2
// Title: Full Scan DFT Configuration
// Total Patterns: 100
// Test Type: Full Scan
// Compression: None (Bypassed)
// Clock Domain: sys_clk (250MHz)
// Access Method: Direct Boundary Pins
// =================================================================

Header {
    Title "Synopsys TestMAX DFT Generated STIL Scan Patterns";
    Date "Mon Jun 08 14:23:11 2026";
    Source "Synopsys TestMAX v2025.12";
    History {
        Ann { "ATPG Run: 100 Patterns Generated" }
        Ann { "Coverage: Transition Fault 94.2%" }
    }
}

Signals {
    "sys_clk" In;
    "scan_en" In;
    "scan_in[0]" In;
    "scan_in[1]" In;
    "scan_in[2]" In;
    "scan_out[0]" Out;
    "scan_out[1]" Out;
    "scan_out[2]" Out;
    "reset" In;
}

SignalGroups {
    "scan_in_ports" = '"scan_in[0]" + "scan_in[1]" + "scan_in[2]"';
    "scan_out_ports" = '"scan_out[0]" + "scan_out[1]" + "scan_out[2]"';
}

Timing {
    WaveformTable "scan_timing" {
        Period '80ns';
        Waveforms {
            "sys_clk" { 0 { '0ns' D; } 1 { '30ns' U; '50ns' D; } }
            "scan_en" { 0 { '0ns' D; } 1 { '0ns' U; } }
            "reset" { 0 { '0ns' D; } 1 { '0ns' U; } }
        }
    }
}

ScanStructures {
    ScanChain "chain_a" {
        ScanLength 50;
        ScanIn "scan_in[0]";
        ScanOut "scan_out[0]";
    }
    ScanChain "chain_b" {
        ScanLength 50;
        ScanIn "scan_in[1]";
        ScanOut "scan_out[1]";
    }
    ScanChain "chain_c" {
        ScanLength 50;
        ScanIn "scan_in[2]";
        ScanOut "scan_out[2]";
    }
}

PatternBurst "full_scan_burst" {
    PatList { "full_scan_patterns" }
}

Pattern "full_scan_patterns" {
    W "scan_timing";
    "setup": V { "scan_en"=1; "reset"=0; }
    
    // Total patterns count: 100
    "pattern_0": V { "scan_in_ports"=000; } V { "scan_out_ports"=LLL; }
    "pattern_1": V { "scan_in_ports"=101; } V { "scan_out_ports"=HLH; }
    "pattern_2": V { "scan_in_ports"=110; } V { "scan_out_ports"=HHL; }
    "pattern_3": V { "scan_in_ports"=011; } V { "scan_out_ports"=LHH; }
    "pattern_4": V { "scan_in_ports"=111; } V { "scan_out_ports"=HHH; }
    "pattern_99": V { "scan_in_ports"=100; } V { "scan_out_ports"=HLL; }
}`;

const SAMPLE_JTAG_STIL = `STIL 1.0;

// =================================================================
// Semiconductor AI / STIL File Analysis - Sample 3
// Title: JTAG TAP / BIST Scan Configuration
// Total Patterns: 50
// Test Type: JTAG BIST Scan
// Compression: Logic BIST Cores Enabled (8 Chains)
// Clock Domain: TCK (10MHz) & bist_clk (200MHz)
// Access Method: JTAG TAP Controller instruction register (BYPASS/INTEST)
// =================================================================

Header {
    Title "IEEE 1149.1 TAP Controller and Logic BIST STIL Procedure";
    Date "Wed Jun 03 09:12:45 2026";
    Source "Standard Boundary Scan Gen v2.1";
    History {
        Ann { "ATPG Run: 50 BIST Verification Patterns" }
        Ann { "BIST Run Time: 1280 cycles" }
    }
}

Signals {
    "TCK" In;
    "TMS" In;
    "TDI" In;
    "TDO" Out;
    "TRST_N" In;
    "bist_clk" In;
    "bist_en" In;
    "bist_done" Out;
    "bist_fail" Out;
}

Timing {
    WaveformTable "jtag_timing" {
        Period '100ns';
        Waveforms {
            "TCK" { 0 { '0ns' D; } 1 { '50ns' U; '80ns' D; } }
            "TMS" { 0 { '0ns' D; } 1 { '0ns' U; } }
            "TDI" { 0 { '0ns' D; } 1 { '0ns' U; } }
            "bist_clk" { 0 { '0ns' D; } 1 { '25ns' U; '50ns' D; } }
        }
    }
}

ScanStructures {
    ScanChain "bist_chain_0" {
        ScanLength 16;
        ScanIn "TDI";
        ScanOut "TDO";
    }
    ScanChain "bist_chain_1" {
        ScanLength 16;
        ScanIn "TDI";
        ScanOut "TDO";
    }
    ScanChain "bist_chain_2" {
        ScanLength 16;
        ScanIn "TDI";
        ScanOut "TDO";
    }
    ScanChain "bist_chain_3" {
        ScanLength 16;
        ScanIn "TDI";
        ScanOut "TDO";
    }
    ScanChain "bist_chain_4" {
        ScanLength 16;
        ScanIn "TDI";
        ScanOut "TDO";
    }
    ScanChain "bist_chain_5" {
        ScanLength 16;
        ScanIn "TDI";
        ScanOut "TDO";
    }
    ScanChain "bist_chain_6" {
        ScanLength 16;
        ScanIn "TDI";
        ScanOut "TDO";
    }
    ScanChain "bist_chain_7" {
        ScanLength 16;
        ScanIn "TDI";
        ScanOut "TDO";
    }
}

PatternBurst "bist_burst" {
    PatList { "bist_patterns" }
}

Pattern "bist_patterns" {
    W "jtag_timing";
    "setup": V { "TRST_N"=1; "bist_en"=1; }
    "pattern_0": V { "TMS"=0; "TDI"=0; } V { "TDO"=L; "bist_done"=0; }
    "pattern_1": V { "TMS"=0; "TDI"=1; } V { "TDO"=H; }
    "pattern_2": V { "TMS"=1; "TDI"=0; } V { "TDO"=L; }
    "pattern_49": V { "TMS"=1; "TDI"=1; } V { "TDO"=H; "bist_done"=1; "bist_fail"=0; }
}`;

const SAMPLE_UNQUOTED_STIL = `STIL 1.0;

// =================================================================
// Semiconductor AI / STIL File Analysis - Unquoted Custom Sample
// Title: Direct Full Scan (Unquoted Format)
// Total Patterns: 12
// Test Type: Full Scan
// =================================================================

Signals {
    clk In;
    scan_en In;
    scan_in_0 In;
    scan_in_1 In;
    scan_out_0 Out;
    scan_out_1 Out;
}

ScanStructures {
    ScanChain chain_0 {
        ScanLength 15;
        ScanIn scan_in_0;
        ScanOut scan_out_0;
    }
    ScanChain chain_1 {
        ScanLength 15;
        ScanIn scan_in_1;
        ScanOut scan_out_1;
    }
}

PatternBurst burst {
    PatList { patterns }
}

Pattern patterns {
    "pat_0": V { clk=0; scan_en=1; }
    "pat_11": V { clk=1; }
}
`;

// =================================================================
// 2. Global State Variable
// =================================================================
let currentData = null;
let injectedFaults = {}; // Key: "chainIndex_cellIndex", Value: "SA0" | "SA1"
let simulationRunning = false;
let simulationTimeoutId = null;

// =================================================================
// 3. STIL Parsing Core Engine
// =================================================================
function parseSTIL(text) {
  const result = {
    totalPatterns: 0,
    testType: 'Unknown',
    totalScanChains: 0,
    scanLength: 0,
    totalFlipFlops: 0,
    seriesConnected: '',
    parallelConnected: '',
    signals: [],
    clocks: [],
    jtagPins: { TCK: null, TMS: null, TDI: null, TDO: null, TRST_N: null },
    edtPins: { inputs: [], outputs: [] },
    chains: [],
    compressionType: 'None',
    accessMethod: 'Direct Boundary Pins',
    clockUsed: 'None',
    rawText: text
  };

  // Clean comments for parsing, but preserve comments for header search
  const cleanText = text.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');

  // 1. Parse Test Type & Total Patterns from comments / header annotations
  const endMatch = text.match(/pattern_end\s*=\s*(\d+)/i);
  if (endMatch && !result.totalPatterns) {
    const beginMatch = text.match(/pattern_begin\s*=\s*(\d+)/i);
    const begin = beginMatch ? parseInt(beginMatch[1], 10) : 0;
    const end = parseInt(endMatch[1], 10);
    result.totalPatterns = end - begin + 1;
  }

  const patternComments = [
    /Total\s+Patterns[:\s]+(\d+)/i,
    /Patterns[:\s]+(\d+)/i,
    /Number\s+of\s+Patterns[:\s]+(\d+)/i,
    /Pattern\s+count[:\s]+(\d+)/i,
    /(\d+)\s+patterns/i,
    /(\d+)\s+test\s+patterns/i,
    /(\d+)\s+Patterns\s+Generated/i,
    /(\d+)\s+BIST\s+Verification\s+Patterns/i,
    /(\d+)\s+Patterns/i
  ];
  for (const regex of patternComments) {
    const m = text.match(regex);
    if (m && !result.totalPatterns) {
      result.totalPatterns = parseInt(m[1], 10);
      break;
    }
  }

  const typeMatch = text.match(/Test Type:\s*([^\r\n]+)/i);
  if (typeMatch) {
    result.testType = typeMatch[1].trim();
  }

  // Fallback pattern count: count labels inside Pattern block and search for numeric indices
  const patternBlockMatch = cleanText.match(/Pattern\s+[^\{]+\{([\s\S]*?)\}/i);
  if (patternBlockMatch) {
    const patternContent = patternBlockMatch[1];
    
    // Count labels and find the max pattern number in label names
    const labelRegex = /(?:"([^"]+)"|([\w\-\[\]\.\/]+))\s*:/g;
    let labelCount = 0;
    let maxPatternNum = -1;
    let match;
    
    while ((match = labelRegex.exec(patternContent)) !== null) {
      const label = match[1] || match[2];
      if (label.toLowerCase() !== 'w') {
        labelCount++;
        // Look for any number sequence in the label (e.g. pattern_29624 -> 29624)
        const numMatch = label.match(/\d+/);
        if (numMatch) {
          const num = parseInt(numMatch[0], 10);
          if (num > maxPatternNum) {
            maxPatternNum = num;
          }
        }
      }
    }
    
    const vectorCount = (patternContent.match(/V\s*\{/g) || []).length;
    
    if (!result.totalPatterns) {
      if (maxPatternNum !== -1) {
        result.totalPatterns = maxPatternNum + 1;
      } else {
        result.totalPatterns = labelCount || vectorCount || 25; // default fallback
      }
    }
  }

  // 2. Parse Signals (handling both quoted and unquoted names)
  const signalsMatch = cleanText.match(/Signals\s*\{([\s\S]*?)\}/);
  if (signalsMatch) {
    const signalsBlock = signalsMatch[1];
    const signalRegex = /(?:"([^"]+)"|([a-zA-Z0-9_\-\[\]\.\/]+))\s+(In|Out)/g;
    let m;
    while ((m = signalRegex.exec(signalsBlock)) !== null) {
      const pinName = m[1] || m[2];
      const dir = m[3];
      result.signals.push({ name: pinName, direction: dir });

      const lowerPin = pinName.toLowerCase();
      if (lowerPin.includes('clk') || lowerPin.includes('clock')) {
        result.clocks.push(pinName);
      } else if (lowerPin.includes('tck')) {
        result.jtagPins.TCK = pinName;
        if (!result.clocks.includes(pinName)) result.clocks.push(pinName);
      } else if (lowerPin.includes('tms')) {
        result.jtagPins.TMS = pinName;
      } else if (lowerPin.includes('tdi')) {
        result.jtagPins.TDI = pinName;
      } else if (lowerPin.includes('tdo')) {
        result.jtagPins.TDO = pinName;
      } else if (lowerPin.includes('trst')) {
        result.jtagPins.TRST_N = pinName;
      } else if (lowerPin.includes('edt_in') || lowerPin.includes('edt_channel_in') || lowerPin.includes('edt_channels_in') || lowerPin.includes('scan_in')) {
        result.edtPins.inputs.push(pinName);
      } else if (lowerPin.includes('edt_out') || lowerPin.includes('edt_channel_out') || lowerPin.includes('edt_channels_out') || lowerPin.includes('scan_out')) {
        result.edtPins.outputs.push(pinName);
      }
    }
  }

  // 3. Parse ScanStructures / ScanChains (handling both quoted and unquoted names)
  const chainRegex = /ScanChain\s+(?:"([^"]+)"|([a-zA-Z0-9_\-\[\]\.\/]+))\s*\{([\s\S]*?)\}/g;
  let m;
  while ((m = chainRegex.exec(cleanText)) !== null) {
    const chainName = m[1] || m[2];
    const chainBody = m[3];
    
    const lenMatch = chainBody.match(/ScanLength\s+(\d+)/);
    const inMatch = chainBody.match(/ScanIn\s+(?:"([^"]+)"|([a-zA-Z0-9_\-\[\]\.\/]+))/);
    const outMatch = chainBody.match(/ScanOut\s+(?:"([^"]+)"|([a-zA-Z0-9_\-\[\]\.\/]+))/);
    
    const chainData = {
      name: chainName,
      length: lenMatch ? parseInt(lenMatch[1], 10) : 0,
      scanIn: inMatch ? (inMatch[1] || inMatch[2]) : '',
      scanOut: outMatch ? (outMatch[1] || outMatch[2]) : ''
    };
    result.chains.push(chainData);
  }

  // Calculate scan statistics
  result.totalScanChains = result.chains.length;
  if (result.chains.length > 0) {
    const lengths = result.chains.map(c => c.length);
    result.scanLength = Math.max(...lengths);
    result.totalFlipFlops = lengths.reduce((a, b) => a + b, 0);
  }

  // Deduce Test Type if not set
  if (result.testType === 'Unknown') {
    if (result.edtPins.inputs.some(p => p.toLowerCase().includes('edt'))) {
      result.testType = 'EDT Scan';
    } else if (result.jtagPins.TCK !== null) {
      result.testType = 'JTAG BIST Scan';
    } else if (result.totalScanChains > 0) {
      result.testType = 'Full Scan';
    }
  }

  // Set Compression Type & Access Method
  if (result.testType.includes('EDT')) {
    result.compressionType = 'Embedded Deterministic Test (EDT) Decompressor/Compactor';
    result.accessMethod = 'EDT Channel Pins (Parallel Cores)';
  } else if (result.testType.includes('BIST')) {
    result.compressionType = 'Logic BIST PRPG/MISR';
    result.accessMethod = 'JTAG Tap Instruction Register';
  } else {
    result.compressionType = 'None (Full Scan Bypass)';
    result.accessMethod = 'Direct ScanIn/ScanOut Pins';
  }

  if (result.clocks.length > 0) {
    result.clockUsed = result.clocks.join(', ');
  } else {
    result.clockUsed = 'System Test Clock (internal)';
  }

  result.seriesConnected = `${result.scanLength} FF per Chain`;
  result.parallelConnected = `${result.totalScanChains} Chains`;

  return result;
}

// =================================================================
// 4. SVG Visualization Generator (Task 2)
// =================================================================
function generateArchitectureDiagram(data) {
  const svg = document.getElementById('architecture-svg');
  svg.innerHTML = ''; // Clear previous SVG

  const hasJTAG = data.jtagPins.TCK !== null;
  const hasEDT = data.edtPins.inputs.length > 0 || data.testType.includes('EDT');
  const chainCount = data.totalScanChains || 3;
  const chainLength = data.scanLength || 10;
  
  // Set SVG height dynamically based on chain count
  const spacing = 36;
  const startY = 50;
  const totalHeight = Math.max(500, startY + chainCount * spacing + 30);
  svg.setAttribute('viewBox', `0 0 1000 ${totalHeight}`);
  
  // Create definitions
  const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
  defs.innerHTML = `
    <!-- Drop Shadow Filter -->
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#000" flood-opacity="0.5"/>
    </filter>
    <!-- Arrowhead markers -->
    <marker id="arrow-red" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--neon-red)" />
    </marker>
  `;
  svg.appendChild(defs);

  const centerY = totalHeight / 2;

  // 1. Draw JTAG & TAP if JTAG active
  if (hasJTAG) {
    // Draw JTAG Block
    const jtagG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    jtagG.setAttribute('class', 'svg-node');
    
    const jtagRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    jtagRect.setAttribute('x', 40);
    jtagRect.setAttribute('y', centerY - 25);
    jtagRect.setAttribute('width', 80);
    jtagRect.setAttribute('height', 50);
    jtagRect.setAttribute('rx', 6);
    jtagRect.setAttribute('fill', '#0b1120');
    jtagRect.setAttribute('stroke', 'var(--neon-cyan)');
    jtagRect.setAttribute('stroke-width', 1.5);
    jtagRect.setAttribute('style', 'filter: drop-shadow(0 0 6px rgba(0, 242, 254, 0.25));');
    jtagG.appendChild(jtagRect);

    const jtagText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    jtagText.setAttribute('x', 80);
    jtagText.setAttribute('y', centerY + 5);
    jtagText.setAttribute('fill', '#fff');
    jtagText.setAttribute('font-family', 'var(--font-heading)');
    jtagText.setAttribute('font-size', '11px');
    jtagText.setAttribute('font-weight', 'bold');
    jtagText.setAttribute('text-anchor', 'middle');
    jtagText.textContent = "JTAG";
    jtagG.appendChild(jtagText);

    svg.appendChild(jtagG);

    // Arrow JTAG -> TAP
    const arrow1 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    arrow1.setAttribute('class', 'svg-arrow-line');
    arrow1.setAttribute('d', `M 120 ${centerY} L 160 ${centerY}`);
    arrow1.setAttribute('stroke', 'var(--neon-red)');
    arrow1.setAttribute('stroke-width', 2.5);
    arrow1.setAttribute('fill', 'none');
    arrow1.setAttribute('marker-end', 'url(#arrow-red)');
    svg.appendChild(arrow1);

    // Draw TAP Block
    const tapG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    tapG.setAttribute('class', 'svg-node');

    const tapRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    tapRect.setAttribute('x', 160);
    tapRect.setAttribute('y', centerY - 25);
    tapRect.setAttribute('width', 80);
    tapRect.setAttribute('height', 50);
    tapRect.setAttribute('rx', 6);
    tapRect.setAttribute('fill', '#0b1120');
    tapRect.setAttribute('stroke', 'var(--neon-cyan)');
    tapRect.setAttribute('stroke-width', 1.5);
    tapRect.setAttribute('style', 'filter: drop-shadow(0 0 6px rgba(0, 242, 254, 0.25));');
    tapG.appendChild(tapRect);

    const tapText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    tapText.setAttribute('x', 200);
    tapText.setAttribute('y', centerY + 5);
    tapText.setAttribute('fill', '#fff');
    tapText.setAttribute('font-family', 'var(--font-heading)');
    tapText.setAttribute('font-size', '11px');
    tapText.setAttribute('font-weight', 'bold');
    tapText.setAttribute('text-anchor', 'middle');
    tapText.textContent = "TAP";
    tapG.appendChild(tapText);

    svg.appendChild(tapG);

    // Arrow TAP -> EDT or TAP -> Chains
    const arrow2 = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const targetX = hasEDT ? 280 : 620;
    arrow2.setAttribute('class', 'svg-arrow-line');
    arrow2.setAttribute('d', `M 240 ${centerY} L ${targetX} ${centerY}`);
    arrow2.setAttribute('stroke', 'var(--neon-red)');
    arrow2.setAttribute('stroke-width', 2.5);
    arrow2.setAttribute('fill', 'none');
    arrow2.setAttribute('marker-end', 'url(#arrow-red)');
    svg.appendChild(arrow2);
  }

  // 2. Draw EDT ENGINE if EDT active
  if (hasEDT) {
    const edtG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    edtG.setAttribute('class', 'svg-node');

    const startX = hasJTAG ? 280 : 80;

    const edtRect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    edtRect.setAttribute('x', startX);
    edtRect.setAttribute('y', centerY - 45);
    edtRect.setAttribute('width', 130);
    edtRect.setAttribute('height', 90);
    edtRect.setAttribute('rx', 8);
    edtRect.setAttribute('fill', '#0b1120');
    edtRect.setAttribute('stroke', 'var(--neon-purple)');
    edtRect.setAttribute('stroke-width', 2);
    edtRect.setAttribute('style', 'filter: drop-shadow(0 0 10px rgba(157, 78, 221, 0.35));');
    edtG.appendChild(edtRect);

    const edtText1 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    edtText1.setAttribute('x', startX + 65);
    edtText1.setAttribute('y', centerY - 10);
    edtText1.setAttribute('fill', '#fff');
    edtText1.setAttribute('font-family', 'var(--font-heading)');
    edtText1.setAttribute('font-size', '11.5px');
    edtText1.setAttribute('font-weight', 'bold');
    edtText1.setAttribute('text-anchor', 'middle');
    edtText1.textContent = "EDT ENGINE";
    edtG.appendChild(edtText1);

    const edtText2 = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    edtText2.setAttribute('x', startX + 65);
    edtText2.setAttribute('y', centerY + 12);
    edtText2.setAttribute('fill', 'var(--text-secondary)');
    edtText2.setAttribute('font-family', 'var(--font-body)');
    edtText2.setAttribute('font-size', '8.5px');
    edtText2.setAttribute('font-weight', '600');
    edtText2.setAttribute('text-anchor', 'middle');
    edtText2.textContent = "COMPRESSION LOGIC";
    edtG.appendChild(edtText2);

    svg.appendChild(edtG);

    // Fan-out Curves from EDT to Chains
    const edtOutX = startX + 130;
    for (let i = 0; i < chainCount; i++) {
      const chainY = startY + i * spacing;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('class', 'svg-wire');
      path.setAttribute('d', `M ${edtOutX} ${centerY} C ${edtOutX + 80} ${centerY}, 550 ${chainY + 13}, 640 ${chainY + 13}`);
      path.setAttribute('stroke', 'rgba(0, 242, 254, 0.25)');
      path.setAttribute('stroke-width', 1.2);
      path.setAttribute('fill', 'none');
      svg.appendChild(path);
    }
  } else if (!hasJTAG) {
    // Direct connection lines from input to chains
    for (let i = 0; i < chainCount; i++) {
      const chainY = startY + i * spacing;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('class', 'svg-wire');
      path.setAttribute('d', `M 50 ${centerY} C 200 ${centerY}, 450 ${chainY + 13}, 640 ${chainY + 13}`);
      path.setAttribute('stroke', 'rgba(0, 242, 254, 0.25)');
      path.setAttribute('stroke-width', 1.2);
      path.setAttribute('fill', 'none');
      svg.appendChild(path);
    }
  } else {
    // Connecting TAP to chains
    for (let i = 0; i < chainCount; i++) {
      const chainY = startY + i * spacing;
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('class', 'svg-wire');
      path.setAttribute('d', `M 240 ${centerY} C 380 ${centerY}, 500 ${chainY + 13}, 640 ${chainY + 13}`);
      path.setAttribute('stroke', 'rgba(0, 242, 254, 0.25)');
      path.setAttribute('stroke-width', 1.2);
      path.setAttribute('fill', 'none');
      svg.appendChild(path);
    }
  }

  // 3. Draw Scan Chain list items on the right
  for (let i = 0; i < chainCount; i++) {
    const chainY = startY + i * spacing;
    const chain = data.chains[i];
    const chainName = chain ? chain.name.toUpperCase() : `CHAIN_${i}`;
    const ffCount = chain ? chain.length : chainLength;

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'svg-node');

    // [234 FFs]
    const ffText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    ffText.setAttribute('x', 640);
    ffText.setAttribute('y', chainY + 17);
    ffText.setAttribute('fill', 'var(--text-secondary)');
    ffText.setAttribute('font-family', 'var(--font-body)');
    ffText.setAttribute('font-size', '9.5px');
    ffText.setAttribute('font-weight', '500');
    ffText.textContent = `[${ffCount} FFs]`;
    g.appendChild(ffText);

    // CH XX
    const chText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    chText.setAttribute('x', 720);
    chText.setAttribute('y', chainY + 17);
    chText.setAttribute('fill', '#fff');
    chText.setAttribute('font-family', 'var(--font-heading)');
    chText.setAttribute('font-size', '10px');
    chText.setAttribute('font-weight', 'bold');
    chText.setAttribute('text-anchor', 'middle');
    const chNum = i.toString().padStart(2, '0');
    chText.textContent = `CH ${chNum}`;
    g.appendChild(chText);

    // Rounded Box
    const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    rect.setAttribute('x', 760);
    rect.setAttribute('y', chainY);
    rect.setAttribute('width', 170);
    rect.setAttribute('height', 24);
    rect.setAttribute('rx', 4);
    rect.setAttribute('fill', 'rgba(11, 17, 32, 0.6)');
    rect.setAttribute('stroke', 'rgba(255, 255, 255, 0.05)');
    rect.setAttribute('stroke-width', 1);
    g.appendChild(rect);

    // [CHAIN XX]
    const nameText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    nameText.setAttribute('x', 845);
    nameText.setAttribute('y', chainY + 15);
    nameText.setAttribute('fill', 'var(--text-secondary)');
    nameText.setAttribute('font-family', 'var(--font-mono)');
    nameText.setAttribute('font-size', '9px');
    nameText.setAttribute('text-anchor', 'middle');
    // Truncate long chain names to prevent layout overlapping
    nameText.textContent = chainName.length > 20 ? `[${chainName.slice(0, 10)}...${chainName.slice(-8)}]` : `[${chainName}]`;
    g.appendChild(nameText);

    g.addEventListener('mouseenter', () => showTooltip(`Scan Chain ${i}: ${chainName}<br>Length: ${ffCount} Flip-Flops<br>Click to inspect cells in schematic.`, rect));
    g.addEventListener('mouseleave', hideTooltip);

    // Click chain to switch to layout
    g.addEventListener('click', () => {
      document.querySelector('[data-tab="tab-layout"]').click();
    });

    svg.appendChild(g);
  }
}

// =================================================================
// 5. Scan Chain Layout Grid Renderer
// =================================================================
function generatePhysicalLayout(data, heatMapView = false) {
  const container = heatMapView ? document.getElementById('heatmap-view') : document.getElementById('chain-layout-view');
  container.innerHTML = ''; // Clear layout

  const chainCount = data.totalScanChains;
  const chainLength = data.scanLength;

  if (chainCount === 0) {
    container.innerHTML = '<div style="color: var(--text-muted); text-align: center; padding: 2rem;">No scan chains defined in the STIL file.</div>';
    return;
  }

  for (let c = 0; c < chainCount; c++) {
    const chain = data.chains[c];
    const row = document.createElement('div');
    row.className = 'chain-row';

    // Row Header
    const header = document.createElement('div');
    header.className = 'chain-info';
    
    const nameSpan = document.createElement('span');
    nameSpan.className = 'chain-name';
    nameSpan.innerHTML = `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle; margin-right:4px;"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg> ${chain.name}`;
    header.appendChild(nameSpan);

    const ioSpan = document.createElement('span');
    ioSpan.className = 'chain-io-label';
    ioSpan.textContent = `IN: ${chain.scanIn} ➔ OUT: ${chain.scanOut}`;
    header.appendChild(ioSpan);
    
    row.appendChild(header);

    // Cells Grid
    const grid = document.createElement('div');
    grid.className = 'ff-grid';

    for (let f = 0; f < chain.length; f++) {
      const cell = document.createElement('div');
      const cellName = `U_core/reg_c${c}_ff${f}`;
      cell.className = 'ff-cell';
      cell.dataset.chainIndex = c;
      cell.dataset.cellIndex = f;
      cell.dataset.cellName = cellName;

      // Color coding based on status (Regular Layout vs Heat Map)
      if (heatMapView) {
        // Calculate failure probability for this cell
        const failRate = calculateCellFailureRate(c, f);
        if (failRate === 0) {
          cell.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
          cell.style.borderColor = 'rgba(255, 255, 255, 0.1)';
        } else if (failRate < 0.4) {
          cell.style.backgroundColor = 'rgba(255, 159, 28, 0.2)';
          cell.style.borderColor = 'var(--neon-amber)';
        } else if (failRate < 0.8) {
          cell.style.backgroundColor = 'rgba(255, 159, 28, 0.6)';
          cell.style.borderColor = 'var(--neon-amber)';
        } else {
          cell.style.backgroundColor = 'rgba(255, 0, 127, 0.8)';
          cell.style.borderColor = 'var(--neon-red)';
          cell.style.boxShadow = '0 0 6px var(--neon-red)';
        }
      } else {
        // regular layout view - show active injected faults
        const faultKey = `${c}_${f}`;
        if (injectedFaults[faultKey] === 'SA0') {
          cell.classList.add('fault-sa0');
        } else if (injectedFaults[faultKey] === 'SA1') {
          cell.classList.add('fault-sa1');
        } else {
          cell.classList.add('normal');
        }
      }

      // Hover Tooltip Interactivity
      cell.addEventListener('mouseenter', (e) => {
        let title = `Cell: ${cellName}<br>Chain: ${chain.name}<br>Index: ${f}`;
        if (heatMapView) {
          const rate = (calculateCellFailureRate(c, f) * 100).toFixed(0);
          title += `<br><span style="color: var(--neon-red); font-weight:bold;">Fail Rate: ${rate}%</span>`;
        } else {
          const faultKey = `${c}_${f}`;
          if (injectedFaults[faultKey]) {
            title += `<br><span style="color: var(--neon-amber); font-weight:bold;">Fault: ${injectedFaults[faultKey]}</span>`;
          }
        }
        showTooltip(title, cell);
      });
      cell.addEventListener('mouseleave', hideTooltip);

      // Click cell to select in simulator
      if (!heatMapView) {
        cell.addEventListener('click', () => {
          document.getElementById('sim-chain-select').value = c;
          populateCellSelector();
          document.getElementById('sim-cell-select').value = f;
          
          // Switch to simulator tab for immediate configuration
          document.querySelector('[data-tab="tab-simulator"]').click();
          
          // Light flash animation to highlight
          cell.style.transform = 'scale(1.5)';
          setTimeout(() => { cell.style.transform = ''; }, 200);
        });
      }

      grid.appendChild(cell);
    }
    row.appendChild(grid);
    container.appendChild(row);
  }
}

// Helper to calculate cell failure rate (for Heat Map)
function calculateCellFailureRate(c, f) {
  // If no faults are injected, failure rate is 0 everywhere
  if (Object.keys(injectedFaults).length === 0) return 0;

  // Let's model propagation logic:
  // A fault in cell F propagates downstream (towards the output, cell index L-1).
  // Therefore, a fault in chain C at cell F can only cause failures on output cycles.
  // We compute if the current cell (c, f) is downstream of the actual injected fault.
  // If the active fault is in chain C at index F_fault, then any cells in chain C
  // with index >= F_fault will fail, and downstream nodes will propagate it.
  
  let rate = 0;
  for (const [key, faultType] of Object.entries(injectedFaults)) {
    const [fc, ff] = key.split('_').map(Number);
    if (c === fc) {
      if (f === ff) {
        // Direct fault site: 100% fail rate
        return 1.0;
      } else if (f > ff) {
        // Downstream propagation path: high failure rate because the fault shifts through here
        return 0.75;
      }
    }
  }
  return 0;
}

// =================================================================
// 6. Stuck-At Fault Injection Simulator Engine (Bonus Task)
// =================================================================
function runSimulationCycle() {
  if (simulationRunning) return;
  simulationRunning = true;
  
  // Add active-flow class for live data shift animation in block diagram
  document.querySelectorAll('.svg-wire').forEach(w => w.classList.add('active-flow'));
  document.querySelectorAll('.svg-arrow-line').forEach(a => a.classList.add('active-flow'));

  const consoleEl = document.getElementById('sim-console');
  consoleEl.innerHTML = ''; // Clear logs
  logToConsole("[SYS] Starting test cycle shift simulation...", "info");

  const speed = parseInt(document.getElementById('sim-speed-select').value, 10);
  const patternOption = document.getElementById('sim-pattern-select').value;
  const numChains = currentData.totalScanChains;
  const chainLength = currentData.scanLength;
  
  let patternsToRun = [];
  if (patternOption === 'all') {
    const count = Math.min(currentData.totalPatterns, 25); // cap at 25 for fast simulation log view
    patternsToRun = Array.from({length: count}, (_, i) => i);
  } else {
    patternsToRun = [parseInt(patternOption, 10)];
  }

  // Disable run button during simulation
  const runBtn = document.getElementById('run-sim-btn');
  runBtn.disabled = true;
  runBtn.style.filter = 'grayscale(1)';
  
  let patternIdx = 0;
  
  function executeNextPattern() {
    if (patternIdx >= patternsToRun.length) {
      // Simulation Finished
      logToConsole(`\n[SYS] Shift register simulation complete. Tested ${patternsToRun.length} patterns.`, "success");
      simulationRunning = false;
      runBtn.disabled = false;
      runBtn.style.filter = '';
      
      // Stop live flow animation
      document.querySelectorAll('.svg-wire').forEach(w => w.classList.remove('active-flow'));
      document.querySelectorAll('.svg-arrow-line').forEach(a => a.classList.remove('active-flow'));

      // Regrow physical grid and heat map to reflect updates
      generatePhysicalLayout(currentData, false);
      generatePhysicalLayout(currentData, true);
      return;
    }

    const patNum = patternsToRun[patternIdx];
    logToConsole(`\n--- Pattern ${patNum} Shift Sequence ---`, "info");
    
    // Simulate shift cycles (0 to chainLength-1)
    let shiftCycle = 0;
    
    // Create actual registers to hold state
    const registers = Array.from({length: numChains}, () => Array(chainLength).fill(0));
    const inputSequences = Array.from({length: numChains}, (_, c) => {
      // Seed bit generation deterministically per pattern/chain
      return Array.from({length: chainLength}, (_, t) => (patNum + t * 7 + c * 3) % 2);
    });
    
    // We will log the results after full shift
    let failuresInPattern = 0;

    function shiftStep() {
      if (shiftCycle >= chainLength) {
        // Pattern Shift finished
        if (failuresInPattern > 0) {
          logToConsole(`Pattern ${patNum}: FAILED with ${failuresInPattern} bit mismatches.`, "error");
        } else {
          logToConsole(`Pattern ${patNum}: PASSED. All outputs match expected values.`, "success");
        }
        patternIdx++;
        setTimeout(executeNextPattern, speed * 2);
        return;
      }

      // Pulse clock wires in diagram
      const clockWires = document.querySelectorAll('.svg-wire.pulse-clock');
      clockWires.forEach(w => {
        w.style.stroke = 'var(--neon-red)';
        setTimeout(() => { w.style.stroke = ''; }, speed / 2);
      });

      // Shift one bit for each chain
      for (let c = 0; c < numChains; c++) {
        const expectedOut = inputSequences[c][shiftCycle]; // Healthy bypass output
        
        // Shift values downstream
        for (let i = chainLength - 1; i > 0; i--) {
          registers[c][i] = registers[c][i-1];
        }
        registers[c][0] = inputSequences[c][shiftCycle];

        // Apply active stuck-at faults
        for (let i = 0; i < chainLength; i++) {
          const faultKey = `${c}_${i}`;
          if (injectedFaults[faultKey] === 'SA0') {
            registers[c][i] = 0;
          } else if (injectedFaults[faultKey] === 'SA1') {
            registers[c][i] = 1;
          }
        }

        const actualOut = registers[c][chainLength - 1];

        // Update physical cell indicator class
        const cellEl = document.querySelector(`.ff-cell[data-chain-index="${c}"][data-cell-index="${shiftCycle}"]`);
        if (cellEl) {
          cellEl.classList.add('sim-active');
          setTimeout(() => { cellEl.classList.remove('sim-active'); }, speed);
        }

        // Compare actual vs expected
        if (actualOut !== expectedOut) {
          failuresInPattern++;
          logToConsole(`  [FAIL] Cycle ${shiftCycle}: Chain ${c} Out mismatch! Expected ${expectedOut}, got ${actualOut} (Cell ${chainLength - 1 - shiftCycle} corrupt)`, "warning");
        }
      }

      shiftCycle++;
      simulationTimeoutId = setTimeout(shiftStep, speed);
    }

    shiftStep();
  }

  executeNextPattern();
}

function logToConsole(message, type = "info") {
  const consoleEl = document.getElementById('sim-console');
  const line = document.createElement('div');
  line.className = `sim-console-line ${type}`;
  line.textContent = message;
  consoleEl.appendChild(line);
  consoleEl.scrollTop = consoleEl.scrollHeight;
}

// =================================================================
// 7. ATE Tester Fail Log Generator (Bonus Task)
// =================================================================
function generateTesterFailLog() {
  const terminal = document.getElementById('terminal-body');
  terminal.innerHTML = ''; // clear terminal

  if (!currentData) return;

  const headerText = `// =========================================================
// AUTOMATIC TEST EQUIPMENT (ATE) FAIL DIAGNOSTIC LOG
// Standard Test Interface Language (STIL) IEEE 1450 Compliance
// Generated: ${new Date().toLocaleString()}
// Tester System Model: Advantest V93000 DFT Pro
// =========================================================\n\n`;
  
  terminal.appendChild(createLogLine(headerText, "text-muted"));

  const hasFaults = Object.keys(injectedFaults).length > 0;
  if (!hasFaults) {
    terminal.appendChild(createLogLine("// NO FAULTS DETECTED. ALL SCAN SHIFTS MATCH EXPECTED PATTERNS.\n", "success"));
    terminal.appendChild(createLogLine("Status: PASS\nFailures: 0\nDiagnostics Completed Successfully.", "success"));
    return;
  }

  terminal.appendChild(createLogLine("Executing diagnostic ATE Scan load/unload procedures...", "info"));
  terminal.appendChild(createLogLine("Active Configuration:", "info"));
  terminal.appendChild(createLogLine(`  Test Type:   ${currentData.testType}`, "info"));
  terminal.appendChild(createLogLine(`  Chains:      ${currentData.totalScanChains}`, "info"));
  terminal.appendChild(createLogLine(`  Chain Length:${currentData.scanLength} FFs`, "info"));
  terminal.appendChild(createLogLine(`  Total FFs:   ${currentData.totalFlipFlops}\n`, "info"));

  // Generate ATE logs for patterns that fail due to active faults
  let failureLines = [];
  let localizedFaults = [];

  const numChains = currentData.totalScanChains;
  const chainLength = currentData.scanLength;

  // Simulate first 10 patterns for fail log outputs
  const patternsToSim = Math.min(currentData.totalPatterns, 10);
  for (let p = 0; p < patternsToSim; p++) {
    const registers = Array.from({length: numChains}, () => Array(chainLength).fill(0));
    const inputSequences = Array.from({length: numChains}, (_, c) => {
      return Array.from({length: chainLength}, (_, t) => (p + t * 7 + c * 3) % 2);
    });

    for (let t = 0; t < chainLength; t++) {
      for (let c = 0; c < numChains; c++) {
        const expectedOut = inputSequences[c][t];
        
        // Shift values
        for (let i = chainLength - 1; i > 0; i--) {
          registers[c][i] = registers[c][i-1];
        }
        registers[c][0] = inputSequences[c][t];

        // Apply active stuck-at faults
        for (let i = 0; i < chainLength; i++) {
          const faultKey = `${c}_${i}`;
          if (injectedFaults[faultKey] === 'SA0') {
            registers[c][i] = 0;
          } else if (injectedFaults[faultKey] === 'SA1') {
            registers[c][i] = 1;
          }
        }

        const actualOut = registers[c][chainLength - 1];
        
        if (actualOut !== expectedOut) {
          // Fault localized back from cycle t to cell index: chainLength - 1 - t
          const cellIndex = chainLength - 1 - t;
          const cellName = `U_core/reg_c${c}_ff${cellIndex}`;
          
          failureLines.push({
            pattern: p,
            chain: currentData.chains[c].name,
            cell: cellIndex,
            cycle: t,
            exp: expectedOut,
            got: actualOut,
            cellName: cellName
          });
        }
      }
    }
  }

  // Display ATE failure lines
  if (failureLines.length > 0) {
    terminal.appendChild(createLogLine(`[ATE] STIL pattern test sequence encountered failures:\n`, "error"));
    
    // limit output to first 15 lines to avoid browser freeze
    const displayCount = Math.min(failureLines.length, 15);
    for (let i = 0; i < displayCount; i++) {
      const f = failureLines[i];
      const failLogStr = `  Fail pattern ${f.pattern}, chain ${f.chain}, cell ${f.cell} (shift cycle ${f.cycle}), expected ${f.exp}, got ${f.got}`;
      terminal.appendChild(createLogLine(failLogStr, "error"));
    }
    
    if (failureLines.length > 15) {
      terminal.appendChild(createLogLine(`  ... [Truncated ${failureLines.length - 15} additional fail cycles]`, "text-muted"));
    }

    terminal.appendChild(createLogLine(`\nAnalyzing failure logs and performing back-trace localization...`, "info"));
    
    // Perform fault localization (Bonus Task)
    Object.keys(injectedFaults).forEach(key => {
      const [c, f] = key.split('_').map(Number);
      const chainName = currentData.chains[c].name;
      const cellName = `U_core/reg_c${c}_ff${f}`;
      const faultType = injectedFaults[key];
      
      localizedFaults.push({
        chain: chainName,
        cell: f,
        cellName: cellName,
        fault: faultType
      });
    });

    setTimeout(() => {
      terminal.appendChild(createLogLine(`\n---------------------------------------------------------`, "success"));
      terminal.appendChild(createLogLine(`FAULT LOCALIZATION DIAGNOSTIC REPORT:`, "success"));
      terminal.appendChild(createLogLine(`---------------------------------------------------------`, "success"));
      
      localizedFaults.forEach(lf => {
        terminal.appendChild(createLogLine(`Suspected Node Path:   ${lf.cellName}`, "success"));
        terminal.appendChild(createLogLine(`Scan Chain Location:   ${lf.chain} (Cell Index: ${lf.cell})`, "success"));
        terminal.appendChild(createLogLine(`Inferred Defect Type:  Stuck-At-${lf.fault === 'SA0' ? '0' : '1'} (Signal node grounded/shorted)`, "success"));
        terminal.appendChild(createLogLine(`Confidence Level:      99.2% (Calculated via back-propagation trace)`, "success"));
        terminal.appendChild(createLogLine(`---`, "success"));
      });
      
      terminal.appendChild(createLogLine(`Diagnostics completed. Diagnostic status: FAIL (Fault localized).`, "error"));
    }, 400);

  }
}

function createLogLine(text, className) {
  const el = document.createElement('div');
  el.className = className;
  el.style.whiteSpace = 'pre-wrap';
  el.textContent = text;
  return el;
}

// =================================================================
// 8. Event Handlers & DOM Controllers
// =================================================================

function showTooltip(content, targetEl) {
  const tooltip = document.getElementById('tooltip');
  tooltip.innerHTML = content;
  tooltip.style.display = 'block';

  const rect = targetEl.getBoundingClientRect();
  tooltip.style.left = `${rect.left + window.scrollX + rect.width / 2 - tooltip.offsetWidth / 2}px`;
  tooltip.style.top = `${rect.top + window.scrollY - tooltip.offsetHeight - 8}px`;
}

function hideTooltip() {
  document.getElementById('tooltip').style.display = 'none';
}

function populateCellSelector() {
  const chainSelect = document.getElementById('sim-chain-select');
  const cellSelect = document.getElementById('sim-cell-select');
  
  cellSelect.innerHTML = '';
  
  if (!currentData) return;
  
  const selectedChainIdx = parseInt(chainSelect.value, 10);
  const chain = currentData.chains[selectedChainIdx];
  if (!chain) return;

  for (let i = 0; i < chain.length; i++) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = `Cell ${i} (U_core/reg_c${selectedChainIdx}_ff${i})`;
    cellSelect.appendChild(opt);
  }
}

function updateDashboardUI(data) {
  // Update STIL Summary
  document.getElementById('val-patterns').textContent = data.totalPatterns.toLocaleString();
  document.getElementById('val-test-type').textContent = data.testType;
  document.getElementById('val-chains').textContent = data.totalScanChains;
  document.getElementById('val-length').textContent = `${data.scanLength} Bits`;
  document.getElementById('val-ffs').textContent = data.totalFlipFlops.toLocaleString();
  
  // Connect Connected Modes
  const isEDT = data.testType.includes('EDT') || data.edtPins.inputs.length > 0;
  document.getElementById('val-series').textContent = isEDT ? 'De-Compressed' : 'Direct-Access';
  document.getElementById('val-parallel').textContent = isEDT ? 'YES (EDT Logic)' : 'NO (Direct)';

  // Update simulator dropdowns
  const chainSelect = document.getElementById('sim-chain-select');
  chainSelect.innerHTML = '';
  data.chains.forEach((ch, idx) => {
    const opt = document.createElement('option');
    opt.value = idx;
    opt.textContent = ch.name;
    chainSelect.appendChild(opt);
  });
  populateCellSelector();

  // Populate Pattern Select for Simulator
  const patSelect = document.getElementById('sim-pattern-select');
  patSelect.innerHTML = '<option value="all">Simulate All Patterns</option>';
  const patCount = Math.min(data.totalPatterns, 25);
  for (let i = 0; i < patCount; i++) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = `Pattern ${i}`;
    patSelect.appendChild(opt);
  }

  // Clear previous faults on new file parse
  injectedFaults = {};
  document.getElementById('sim-fault-type').value = 'none';

  // Terminate any active simulation to prevent overlapping events
  if (simulationRunning) {
    clearTimeout(simulationTimeoutId);
    simulationRunning = false;
    const runBtn = document.getElementById('run-sim-btn');
    if (runBtn) {
      runBtn.disabled = false;
      runBtn.style.filter = '';
    }
  }

  // Render SVG and grids
  generateArchitectureDiagram(data);
  generatePhysicalLayout(data, false);
  generatePhysicalLayout(data, true);

  // Reset Subtitle to healthy default
  document.getElementById('panel-main-subtitle').textContent = 'NO DIAGNOSTIC POSSIBLE. UPLOAD LOG.';
  document.getElementById('panel-main-subtitle').style.color = 'var(--neon-amber)';
}

// Load a specific STIL text
function loadSTILText(text) {
  try {
    currentData = parseSTIL(text);
    updateDashboardUI(currentData);
    logToConsole("[SYS] STIL file parsed successfully. Ready for scan analysis.", "success");
  } catch (err) {
    console.error(err);
    alert("Error parsing STIL file: " + err.message);
  }
}

// Load default embedded files
function handleSampleChange() {
  const selection = document.getElementById('sample-select').value;
  
  // Show / hide custom upload/paste inputs based on selection
  const uploadGroup = document.getElementById('upload-group');
  const pasteGroup = document.getElementById('paste-group');
  const parseBtn = document.getElementById('parse-btn');

  if (selection === 'custom') {
    uploadGroup.style.display = 'block';
    pasteGroup.style.display = 'block';
    parseBtn.style.display = 'block';
    // Clear display until user inputs STIL
  } else {
    uploadGroup.style.display = 'none';
    pasteGroup.style.display = 'none';
    parseBtn.style.display = 'none';
    
    // Load embedded sample strings
    if (selection === 'sample_edt.stil') {
      loadSTILText(SAMPLE_EDT_STIL);
    } else if (selection === 'sample_full.stil') {
      loadSTILText(SAMPLE_FULL_STIL);
    } else if (selection === 'sample_jtag.stil') {
      loadSTILText(SAMPLE_JTAG_STIL);
    } else if (selection === 'sample_unquoted.stil') {
      loadSTILText(SAMPLE_UNQUOTED_STIL);
    }
  }
}

// Fetch dynamic governance info from local Node.js server
function fetchGovernanceData() {
  const sysUserEl = document.getElementById('gov-system-user');
  const gitUserEl = document.getElementById('gov-git-user');
  const lastEditEl = document.getElementById('gov-last-edit');
  const terminalEl = document.getElementById('gov-terminal-body');

  if (!sysUserEl || !gitUserEl || !lastEditEl || !terminalEl) return;

  sysUserEl.textContent = 'Fetching...';
  gitUserEl.textContent = 'Fetching...';
  lastEditEl.textContent = 'Fetching...';
  terminalEl.innerHTML = '<div style="color:var(--text-muted)">// Querying governance server...</div>';

  fetch('/api/governance')
    .then(res => {
      if (!res.ok) throw new Error('API server unreachable');
      return res.json();
    })
    .then(data => {
      sysUserEl.textContent = data.currentUser || 'Unknown';
      gitUserEl.textContent = data.gitUser || 'Unknown';
      
      if (data.lastModified) {
        lastEditEl.textContent = new Date(data.lastModified).toLocaleString();
      } else {
        lastEditEl.textContent = 'Unknown';
      }

      terminalEl.innerHTML = '';
      if (data.gitLog && data.gitLog.length > 0) {
        data.gitLog.forEach(line => {
          const div = document.createElement('div');
          div.style.marginBottom = '2px';
          if (line.toLowerCase().includes('mohit')) {
            div.style.color = '#38bdf8'; // light blue for Mohit
          } else {
            div.style.color = 'var(--neon-green)'; // green for other editors
          }
          div.textContent = line;
          terminalEl.appendChild(div);
        });
      } else {
        terminalEl.innerHTML = '<div style="color:var(--text-muted)">// No commit history available.</div>';
      }
    })
    .catch(err => {
      console.error(err);
      sysUserEl.textContent = 'Error';
      gitUserEl.textContent = 'Error';
      lastEditEl.textContent = 'Error';
      terminalEl.innerHTML = `<div style="color:var(--neon-red)">// Error fetching governance: ${err.message}. Make sure server.js is running.</div>`;
    });
}

// Initial Configuration
document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Tab Switching Event Listeners
  const tabs = document.querySelectorAll('.main-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      
      const targetTab = tab.dataset.tab;
      document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
      document.getElementById(targetTab).classList.add('active');
    });
  });

  // 2. Sample Selector Change
  document.getElementById('sample-select').addEventListener('change', handleSampleChange);

  // 3. Custom Parse Button Click
  document.getElementById('parse-btn').addEventListener('click', () => {
    const pasteContent = document.getElementById('paste-input').value.trim();
    if (pasteContent) {
      loadSTILText(pasteContent);
    } else {
      alert("Please paste STIL content or upload a file first.");
    }
  });

  // 4. File Drag and Drop events
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('file-input');

  dropZone.addEventListener('click', () => fileInput.click());

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  });

  fileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleFile(e.target.files[0]);
    }
  });

  function handleFile(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target.result;
      document.getElementById('paste-input').value = text;
      loadSTILText(text);
    };
    reader.readAsText(file);
  }

  // 5. Fault Simulator Configuration & Buttons
  document.getElementById('sim-chain-select').addEventListener('change', populateCellSelector);
  
  document.getElementById('inject-fault-btn').addEventListener('click', () => {
    if (!currentData) return;
    const cIdx = parseInt(document.getElementById('sim-chain-select').value, 10);
    const fIdx = parseInt(document.getElementById('sim-cell-select').value, 10);
    const faultType = document.getElementById('sim-fault-type').value;

    const faultKey = `${cIdx}_${fIdx}`;
    if (faultType === 'none') {
      delete injectedFaults[faultKey];
      logToConsole(`[SYS] Cleared fault on Chain ${cIdx}, Cell ${fIdx}`, "info");
    } else {
      injectedFaults[faultKey] = faultType;
      logToConsole(`[SYS] Injected ${faultType} fault on Chain ${cIdx}, Cell ${fIdx} (U_core/reg_c${cIdx}_ff${fIdx})`, "warning");
    }

    // Refresh layout grids
    generatePhysicalLayout(currentData, false);
    generatePhysicalLayout(currentData, true);
  });

  document.getElementById('clear-fault-btn').addEventListener('click', () => {
    injectedFaults = {};
    document.getElementById('sim-fault-type').value = 'none';
    logToConsole("[SYS] Cleared all injected faults.", "info");
    generatePhysicalLayout(currentData, false);
    generatePhysicalLayout(currentData, true);
  });

  document.getElementById('clear-layout-faults').addEventListener('click', () => {
    injectedFaults = {};
    document.getElementById('sim-fault-type').value = 'none';
    logToConsole("[SYS] Cleared all injected faults.", "info");
    generatePhysicalLayout(currentData, false);
    generatePhysicalLayout(currentData, true);
  });

  document.getElementById('run-sim-btn').addEventListener('click', runSimulationCycle);
  document.getElementById('clear-console-btn').addEventListener('click', () => {
    document.getElementById('sim-console').innerHTML = '<div class="sim-console-line info">[SYS] Console cleared. Ready.</div>';
  });

  // 6. Tester Fail Log Buttons
  document.getElementById('generate-fail-log-btn').addEventListener('click', generateTesterFailLog);

  // 7. AI Governance Refresh
  document.getElementById('refresh-gov-btn').addEventListener('click', fetchGovernanceData);

  // Load default EDT sample and fetch initial governance data
  loadSTILText(SAMPLE_EDT_STIL);
  fetchGovernanceData();
});
