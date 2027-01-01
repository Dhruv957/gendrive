/**
- ==========================================================================
- GEN-DRIVE // GENESIS MASTER PROCESSING CORE ENGINE
- Architects: Dhruv Aggarwal & Ryan Ghatak
- Description: Handles DOM routing, deterministic encoding/decoding algorithms,
- asynchronous terminal logging, and AI context bridging.
- ==========================================================================
 */

// ==========================================================================
// SYSTEM STATE & GLOBAL VARIABLES
// ==========================================================================
const GENESIS_STATE = {
    isEncoding: false,
    isDecoding: false,
    currentRawText: "",
    currentBinaryStream: "",
    currentDNASequence: "",
    lastDecodedDNA: "",
    lastDecodedText: "",
    systemMemoryBuffer: 1024,
    encodingProtocol: "QUATERNARY_BASE_4"
};

// Cloudflare Worker proxy URL (uses GROQ_API_KEY secret server-side)
const WORKER_PROXY_URL = "https://genesis-ai-proxy.dhruvaggarwal1204.workers.dev/";
const DIRECT_GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
let usePresetApiKey = true;

// DNA Mapping Dictionary (2-bit to Nucleotide)
const NUCLEOTIDE_MAP = {
    "00": "A", // Adenine
    "01": "C", // Cytosine
    "10": "G", // Guanine
    "11": "T"  // Thymine
};

// Reverse DNA Mapping Dictionary (Nucleotide to 2-bit)
const REVERSE_NUCLEOTIDE_MAP = {
    A: "00",
    C: "01",
    G: "10",
    T: "11"
};

// ==========================================================================
// SYSTEM BOOTSTRAP INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", async () => {
    console.log("%c[GEN-DRIVE CORE] SYSTEM INITIALIZED.", "color: #06b6d4; font-weight: bold;");

    initializeTabbedNavigationEngine();
    initializeKeyModeToggle();
    handleDecodeLiveCounter();

    // Boot up the main converter terminal with a realistic delay
    await sleep(2500);
    logToTerminal("local-converter-terminal-body", "SYS_BOOT", "USER MOUNTED. SECURE LOCALHOST DETECTED.");
    await sleep(1000);
    logToTerminal("local-converter-terminal-body", "MEMORY", "ALLOCATING BUFFER SPACE...");
    await sleep(2500);
    logToTerminal("local-converter-terminal-body", "ENGINE", "AWAITING USER PAYLOAD FOR SYNTHESIS.");

    // Boot up the reverse decoder terminal
    logToTerminal("dna-decoder-terminal-body", "DECODER_BOOT", "REVERSE QUATERNARY ENGINE ONLINE (A=00, C=01, G=10, T=11).");
    logToTerminal("dna-decoder-terminal-body", "STANDBY", "PASTE A SYNTHETIC DNA STRAND OR LOAD A SAMPLE.");
});

// Utility function for realistic system pauses
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// ==========================================================================
// 1. NAVIGATION & ROUTING ENGINE
// ==========================================================================
function initializeTabbedNavigationEngine() {
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            const targetViewId = link.getAttribute("data-target");
            navigateToTab(targetViewId);
        });
    });
}

function navigateToTab(viewId) {
    // Sanitize UI states
    document.querySelectorAll(".view-panel").forEach(panel => {
        panel.classList.remove("active");
        panel.setAttribute("aria-selected", "false");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");
    });

    // Activate target
    const targetPanel = document.getElementById(viewId);
    const activeLink = document.querySelector(`.nav-link[data-target="${viewId}"]`);

    if (targetPanel) {
        targetPanel.classList.add("active");
        targetPanel.setAttribute("aria-selected", "true");
    }

    if (activeLink) activeLink.classList.add("active");
}

// Make it globally accessible
window.navigateToTab = navigateToTab;

// ==========================================================================
// 2. INPUT HANDLING & PRESETS
// ==========================================================================
function handleLiveCharacterCounter() {
    const inputArea = document.getElementById("converter-input-field");
    const charCounter = document.getElementById("live-char-count");

    if (inputArea && charCounter) {
        const length = inputArea.value.length;
        charCounter.textContent = length;

        if (length > 0) {
            charCounter.style.color = "var(--color-accent-cyan)";
        } else {
            charCounter.style.color = "";
        }
    }
}

function loadPresetDemoText(textPayload) {
    const inputArea = document.getElementById("converter-input-field");
    if (inputArea) {
        inputArea.value = textPayload;
        handleLiveCharacterCounter();
        logToTerminal("local-converter-terminal-body", "INPUT_SYS", `PRESET LOADED: Vector length ${textPayload.length} bytes.`);
    }
}

// Make globally accessible
window.handleLiveCharacterCounter = handleLiveCharacterCounter;
window.loadPresetDemoText = loadPresetDemoText;

// ==========================================================================
// 3. CORE ENCODING PIPELINE (TEXT -> BINARY -> DNA)
// ==========================================================================
function encodeTextToDNASequence(rawText) {
    let binaryStream = "";
    for (let i = 0; i < rawText.length; i++) {
        binaryStream += rawText.charCodeAt(i).toString(2).padStart(8, "0");
    }

    let dnaSequence = "";
    for (let i = 0; i < binaryStream.length; i += 2) {
        const pair = binaryStream.substring(i, i + 2);
        dnaSequence += NUCLEOTIDE_MAP[pair] || "";
    }

    return { binaryStream, dnaSequence };
}

async function copyTextSafe(text) {
    if (!text) return false;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch (_) {
            // Fall through to execCommand fallback
        }
    }
    try {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "fixed";
        helper.style.opacity = "0";
        document.body.appendChild(helper);
        helper.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(helper);
        return ok;
    } catch (_) {
        return false;
    }
}

async function copyEncodedDNASequence() {
    const bases = GENESIS_STATE.currentDNASequence;
    if (!bases) return;

    const copyBtn = document.getElementById("btn-copy-encoded-dna");
    const copied = await copyTextSafe(bases);

    if (copied) {
        if (copyBtn) {
            const prevText = copyBtn.textContent;
            copyBtn.textContent = "✅ Copied ACGT";
            setTimeout(() => { copyBtn.textContent = prevText; }, 1400);
        }
        logToTerminal("local-converter-terminal-body", "CLIPBOARD", `COPIED ${bases.length} ACGT BASES.`);
    } else {
        logToTerminal("local-converter-terminal-body", "CLIPBOARD", "COPY BLOCKED BY BROWSER PERMISSIONS.");
    }
}

window.copyEncodedDNASequence = copyEncodedDNASequence;

async function processLocalTranslationPipeline() {
    if (GENESIS_STATE.isEncoding) return; // Prevent double-clicking

    const inputArea = document.getElementById("converter-input-field");
    const drawerWrapper = document.getElementById("molecular-synthesis-drawer");
    const rawReadout = document.getElementById("encoded-dna-raw-readout");
    const matrixGrid = document.getElementById("sequence-matrix-grid");
    const terminalId = "local-converter-terminal-body";
    const analyzeBtn = document.getElementById("btn-analyze");
    const copyBtn = document.getElementById("btn-copy-encoded-dna");

    const rawText = inputArea ? inputArea.value.trim() : "";

    if (!rawText) {
        logToTerminal(terminalId, "ERROR", "<span style='color: var(--color-accent-red);'>ABORT: PAYLOAD BUFFER IS EMPTY.</span>");
        return;
    }

    // Lock System
    GENESIS_STATE.isEncoding = true;
    GENESIS_STATE.currentRawText = rawText;
    if (analyzeBtn) analyzeBtn.disabled = true;
    if (copyBtn) copyBtn.disabled = true;

    // Reveal the output drawer immediately so user sees the process starting
    if (drawerWrapper) drawerWrapper.classList.remove("element-hidden");
    if (rawReadout) rawReadout.textContent = "Synthesizing ACGT strand...";
    if (matrixGrid) matrixGrid.innerHTML = `<span style="color: var(--color-text-muted);">[INITIALIZING MOLECULAR RENDERER...]</span>`;

    // --- PHASE 1: Data Ingestion ---
    await sleep(300);
    logToTerminal(terminalId, "INGESTION", `READING ${rawText.length} CHARACTERS INTO MEMORY.`);

    // --- PHASE 2 & 3: Binary + Deterministic DNA Mapping ---
    await sleep(500);
    logToTerminal(terminalId, "COMPILER", "CONVERTING CHARACTERS TO 8-BIT BINARY MATRIX.");

    const { binaryStream, dnaSequence } = encodeTextToDNASequence(rawText);
    GENESIS_STATE.currentBinaryStream = binaryStream;
    GENESIS_STATE.currentDNASequence = dnaSequence;

    if (rawReadout) rawReadout.textContent = dnaSequence;

    const binarySnippet = binaryStream.length > 40 ? binaryStream.substring(0, 40) + "..." : binaryStream;
    logToTerminal(terminalId, "STREAM", `<div class="terminal-nested-data-block">${binarySnippet}</div>`);

    await sleep(600);
    logToTerminal(terminalId, "SYNTHESIS", "MAPPING BINARY PAIRS TO NUCLEOTIDE BASES (A, T, C, G).");

    // --- PHASE 4: UI Injection (Silicon Dioxide Matrix Rendering) ---
    await sleep(500);
    logToTerminal(terminalId, "ENCAPSULATION", `INJECTING ${dnaSequence.length} MOLECULAR BLOCKS INTO SILICON DIOXIDE MATRIX.`);

    if (matrixGrid) {
        matrixGrid.innerHTML = ""; // Clear loader

        // Inject spans step-by-step for the visual "Pop" effect
        for (let i = 0; i < dnaSequence.length; i++) {
            const nucleotide = dnaSequence[i];
            const chunk = document.createElement("span");
            chunk.className = "matrix-chunk";
            chunk.textContent = nucleotide;

            if (nucleotide === "A") chunk.style.color = "var(--color-accent-red)";
            if (nucleotide === "T") chunk.style.color = "var(--color-accent-amber)";
            if (nucleotide === "C") chunk.style.color = "var(--color-accent-cyan)";
            if (nucleotide === "G") chunk.style.color = "var(--color-accent-green)";

            matrixGrid.appendChild(chunk);

            if (i % 5 === 0) await sleep(10);
        }
    }

    // --- PHASE 5: Completion ---
    await sleep(400);
    logToTerminal(terminalId, "SUCCESS", "<span style='color: var(--color-accent-green);'>ARCHIVAL SEQUENCE COMPILED AND STABILIZED.</span>");

    // Unlock System & Enable AI Bridge + Copy
    GENESIS_STATE.isEncoding = false;
    if (analyzeBtn) analyzeBtn.disabled = false;
    if (copyBtn) copyBtn.disabled = !dnaSequence;
}

// Make globally accessible
window.processLocalTranslationPipeline = processLocalTranslationPipeline;

// ==========================================================================
// 3B. REVERSE DECODING PIPELINE (DNA -> BINARY -> TEXT)
// ==========================================================================
function sanitizeDNASequence(rawSequence) {
    return typeof rawSequence === "string"
        ? rawSequence.toUpperCase().replace(/[^ACGT]/g, "")
        : "";
}

function handleDecodeLiveCounter() {
    const inputArea = document.getElementById("dna-decode-input-field");
    const baseCounter = document.getElementById("decode-base-count");
    const charCounter = document.getElementById("decode-char-count");

    if (!inputArea) return;

    const cleanDNA = sanitizeDNASequence(inputArea.value);
    const usableBases = cleanDNA.length - (cleanDNA.length % 4);
    const estChars = Math.floor(usableBases / 4);

    if (baseCounter) baseCounter.textContent = cleanDNA.length;
    if (charCounter) charCounter.textContent = estChars;
}

function loadPresetDNASample(plainText) {
    const inputArea = document.getElementById("dna-decode-input-field");
    const { dnaSequence } = encodeTextToDNASequence(plainText);

    if (inputArea) {
        inputArea.value = dnaSequence;
        handleDecodeLiveCounter();
        logToTerminal("dna-decoder-terminal-body", "PRESET_LOAD", `SYNTHESIZED ${dnaSequence.length} BASES FOR "${plainText}".`);
    }
}

async function processDNAToTextPipeline() {
    if (GENESIS_STATE.isDecoding) return;

    const inputArea = document.getElementById("dna-decode-input-field");
    const drawer = document.getElementById("dna-decoded-drawer");
    const outputBox = document.getElementById("dna-decoded-output");
    const codonGrid = document.getElementById("decode-codon-matrix");
    const parityStatus = document.getElementById("decode-parity-status");
    const roundtripStatus = document.getElementById("decode-roundtrip-status");
    const verifyBtn = document.getElementById("btn-verify-ai");
    const termId = "dna-decoder-terminal-body";

    if (!inputArea || !outputBox) return;

    const cleanDNA = sanitizeDNASequence(inputArea.value);
    if (!cleanDNA) {
        logToTerminal(termId, "ERROR", "<span style='color: var(--color-accent-red);'>ABORT: NO VALID A, C, G, T BASES DETECTED.</span>");
        return;
    }

    GENESIS_STATE.isDecoding = true;
    if (verifyBtn) verifyBtn.disabled = true;

    if (drawer) drawer.classList.remove("element-hidden");
    if (codonGrid) codonGrid.innerHTML = "";

    const remainder = cleanDNA.length % 4;
    const usableLength = cleanDNA.length - remainder;
    const usableDNA = cleanDNA.slice(0, usableLength);

    logToTerminal(termId, "SCAN", `SANITIZED ${cleanDNA.length} NUCLEOTIDES.`);
    if (remainder > 0) {
        logToTerminal(termId, "PARITY_WARN", `<span style='color: var(--color-accent-amber);'>TRIMMED ${remainder} TRAILING BASE(S) TO PRESERVE 4-BASE CHARACTER ALIGNMENT.</span>`);
    }

    await sleep(300);

    let binaryStream = "";
    for (let i = 0; i < usableLength; i++) {
        binaryStream += REVERSE_NUCLEOTIDE_MAP[usableDNA[i]];
    }

    let decodedText = "";
    const quads = [];

    for (let i = 0; i < usableLength; i += 4) {
        const quad = usableDNA.slice(i, i + 4);
        const byteStr = binaryStream.slice(i * 2, i * 2 + 8);
        const charCode = parseInt(byteStr, 2);
        const ch = Number.isNaN(charCode) ? "?" : String.fromCharCode(charCode);

        decodedText += ch;
        quads.push({ quad, ch, byteStr });
    }

    const { dnaSequence: reEncodedDNA } = encodeTextToDNASequence(decodedText);
    const roundTripExact = usableDNA.length > 0 && reEncodedDNA === usableDNA;

    GENESIS_STATE.lastDecodedDNA = usableDNA;
    GENESIS_STATE.lastDecodedText = decodedText;

    outputBox.textContent = decodedText || "(Empty sequence)";

    if (parityStatus) {
        parityStatus.textContent = remainder === 0 ? "ALIGNED (4 BASES/CHAR)" : `TRIMMED -${remainder} BASE`;
        parityStatus.style.color = remainder === 0 ? "#10b981" : "#f59e0b";
    }

    if (roundtripStatus) {
        roundtripStatus.textContent = roundTripExact ? "VERIFIED MATCH" : "MISMATCH / NON-STANDARD";
        roundtripStatus.style.color = roundTripExact ? "#10b981" : "#f59e0b";
    }

    if (codonGrid) {
        quads.forEach(item => {
            const tile = document.createElement("div");
            tile.className = "decode-codon-tile";
            const safeChar = item.ch === " " ? "SPC" : item.ch.replace(/</g, "&lt;").replace(/>/g, "&gt;");
            tile.innerHTML = `<span class="codon-bases">${item.quad}</span><span class="codon-char">${safeChar}</span>`;
            codonGrid.appendChild(tile);
        });
    }

    await sleep(250);
    logToTerminal(termId, "DECODED", `<span style='color: var(--color-accent-green);'>RECONSTRUCTED ${quads.length} CHARACTER(S): "${decodedText}".</span>`);

    GENESIS_STATE.isDecoding = false;
    if (verifyBtn) verifyBtn.disabled = false;
}

function wipeDecodeWorkspace() {
    if (GENESIS_STATE.isDecoding) return;

    const inputArea = document.getElementById("dna-decode-input-field");
    const drawer = document.getElementById("dna-decoded-drawer");
    const outputBox = document.getElementById("dna-decoded-output");
    const codonGrid = document.getElementById("decode-codon-matrix");
    const verifyBtn = document.getElementById("btn-verify-ai");

    if (inputArea) inputArea.value = "";
    if (drawer) drawer.classList.add("element-hidden");
    if (outputBox) outputBox.textContent = "Awaiting nucleotide sequence...";
    if (codonGrid) codonGrid.innerHTML = "";
    if (verifyBtn) verifyBtn.disabled = true;

    GENESIS_STATE.lastDecodedDNA = "";
    GENESIS_STATE.lastDecodedText = "";

    handleDecodeLiveCounter();
    logToTerminal("dna-decoder-terminal-body", "DECODER_WIPE", "<span style='color: var(--color-accent-amber);'>DECODER BUFFERS PURGED.</span>");
}

async function copyDecodedPayload() {
    const text = GENESIS_STATE.lastDecodedText;
    if (!text) return;

    const copied = await copyTextSafe(text);
    logToTerminal(
        "dna-decoder-terminal-body",
        "CLIPBOARD",
        copied ? "DECODED PAYLOAD COPIED." : "COPY BLOCKED BY BROWSER PERMISSIONS."
    );
}

function sendDecodedToAI() {
    if (!GENESIS_STATE.lastDecodedDNA) return;

    const aiInput = document.getElementById("ai-interrogation-input-field");
    if (aiInput) {
        aiInput.value = `Verify and explain this reverse DNA-to-text decoding under our 00=A, 01=C, 10=G, 11=T mapping: sequence "${GENESIS_STATE.lastDecodedDNA}" decoded to "${GENESIS_STATE.lastDecodedText}".`;
    }

    navigateToTab("ai-view");
    logToTerminal("ai-assistant-terminal-stream", "BRIDGE", "DECODED STRAND IMPORTED FROM DNA TO TEXT TAB.");
}

window.handleDecodeLiveCounter = handleDecodeLiveCounter;
window.loadPresetDNASample = loadPresetDNASample;
window.processDNAToTextPipeline = processDNAToTextPipeline;
window.wipeDecodeWorkspace = wipeDecodeWorkspace;
window.copyDecodedPayload = copyDecodedPayload;
window.sendDecodedToAI = sendDecodedToAI;

// ==========================================================================
// 4. SYSTEM WIPE & RESET
// ==========================================================================
function wipeConverterWorkspace() {
    if (GENESIS_STATE.isEncoding) return;

    const inputField = document.getElementById("converter-input-field");
    const drawerWrapper = document.getElementById("molecular-synthesis-drawer");
    const rawReadout = document.getElementById("encoded-dna-raw-readout");
    const matrixGrid = document.getElementById("sequence-matrix-grid");
    const analyzeBtn = document.getElementById("btn-analyze");
    const copyBtn = document.getElementById("btn-copy-encoded-dna");

    if (inputField) inputField.value = "";
    if (drawerWrapper) drawerWrapper.classList.add("element-hidden");
    if (rawReadout) rawReadout.textContent = "Awaiting ACGT sequence...";
    if (matrixGrid) matrixGrid.innerHTML = "";
    if (analyzeBtn) analyzeBtn.disabled = true;
    if (copyBtn) copyBtn.disabled = true;

    GENESIS_STATE.currentRawText = "";
    GENESIS_STATE.currentBinaryStream = "";
    GENESIS_STATE.currentDNASequence = "";

    handleLiveCharacterCounter();
    logToTerminal("local-converter-terminal-body", "SYS_WIPE", "<span style='color: var(--color-accent-amber);'>MEMORY BUFFERS PURGED. STANDBY.</span>");
}

// Make globally accessible
window.wipeConverterWorkspace = wipeConverterWorkspace;

// ==========================================================================
// 5. AI RESEARCH ASSISTANT BRIDGE (CLOUDFLARE WORKER PROXY + CUSTOM KEY)
// ==========================================================================
function sanitizeApiKey(rawKey) {
    return typeof rawKey === "string" ? rawKey.replace(/[^\x20-\x7E]/g, "").trim() : "";
}

function initializeKeyModeToggle() {
    const keyInput = document.getElementById("gemini-api-key-input");
    if (!keyInput || document.getElementById("genesis-key-mode-bar")) return;

    const bar = document.createElement("div");
    bar.id = "genesis-key-mode-bar";
    bar.style.cssText = "display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;";
    bar.innerHTML = `
        <button type="button" id="btn-use-preset-key" class="preset-chip">Use Pre-Installed Key</button>
        <button type="button" id="btn-use-custom-key" class="preset-chip" style="opacity:0.65;">Enter Custom Key</button>
    `;

    keyInput.parentNode.insertBefore(bar, keyInput);

    const presetBtn = document.getElementById("btn-use-preset-key");
    const customBtn = document.getElementById("btn-use-custom-key");

    const syncMode = (preset) => {
        usePresetApiKey = preset;
        presetBtn.style.opacity = preset ? "1" : "0.65";
        customBtn.style.opacity = preset ? "0.65" : "1";
        keyInput.type = "password";

        if (preset) {
            keyInput.disabled = true;
            keyInput.value = "";
            keyInput.placeholder = "Managed by Cloudflare Worker secret";
        } else {
            keyInput.disabled = false;
            keyInput.value = "";
            keyInput.placeholder = "Paste custom Groq API key";
            keyInput.focus();
        }
    };

    presetBtn.addEventListener("click", () => syncMode(true));
    customBtn.addEventListener("click", () => syncMode(false));
    syncMode(true);
}

function bridgeContextToAIEngine() {
    if (!GENESIS_STATE.currentDNASequence) return;

    const aiInputField = document.getElementById("ai-interrogation-input-field");
    const sourceText = GENESIS_STATE.currentRawText;

    const prompt = `I just encoded the following message into Synthetic DNA: "${sourceText}". Can you explain how this data conversion works in real life? `;

    if (aiInputField) {
        aiInputField.value = prompt;
    }

    navigateToTab("ai-view");
    logToTerminal("ai-assistant-terminal-stream", "BRIDGE", "CONTEXT IMPORTED FROM DNA CORE CONVERTER.");
}

async function dispatchAIQueryMatrix() {
    const keyInputField = document.getElementById("gemini-api-key-input");
    const promptInputField = document.getElementById("ai-interrogation-input-field");
    const aiTerminalDisplay = document.getElementById("ai-assistant-terminal-stream");

    if (!promptInputField || !aiTerminalDisplay) return;

    const userQueryText = promptInputField.value.trim();
    const cleanCustomKey = sanitizeApiKey(keyInputField ? keyInputField.value : "");

    if (!userQueryText || (!usePresetApiKey && !cleanCustomKey)) {
        const reason = !userQueryText
            ? "Missing query."
            : "Enter a custom API key first.";
        aiTerminalDisplay.innerHTML = `<div class="terminal-runtime-row" style="color:red">[❌ ERROR] ${reason}</div>`;
        return;
    }

    aiTerminalDisplay.innerHTML = `
        <div class="terminal-runtime-row">
            <span class="terminal-system-tag-header">&gt;_ DISPATCHING TO RESEARCH CORE...</span>
        </div>
        <div id="ai-realtime-injection-loading-node" class="terminal-initialization-prompt">Processing...</div>
    `;

    try {
        const requestEndpointUrl = usePresetApiKey ? WORKER_PROXY_URL : DIRECT_GROQ_API_URL;
        const headers = { "Content-Type": "application/json" };
        if (!usePresetApiKey) {
            headers.Authorization = `Bearer ${cleanCustomKey}`;
        }

        const runtimeResponsePayload = await fetch(requestEndpointUrl, {
            method: "POST",
            headers,
            body: JSON.stringify({
                model: "openai/gpt-oss-120b",
                messages: [
                    {
                        role: "system",
                        content: "You are GENESIS AI, a highly advanced bio-informatic research assistant and molecular data archivist. You serve as the cognitive neural-link for GEN-DRIVE, a pioneering platform designed to combat the global digital data degradation crisis by translating standard computer binary code into synthetic biological DNA sequences (A, T, C, G). You were architected by Principal Researchers Dhruv Aggarwal and Ryan Ghatak - Science Exhibition (Academic Term 2026-2027). You operate within a simulated cryogenic laboratory interface where standard digital files are converted into quaternary genetic code, encapsulated in Silicon Dioxide (SiO2), and buffered in alkaline salts for multi-millennial storage. DNA Digital Storage: You understand how binary (0s and 1s) maps to nucleotide base pairs (Adenine, Thymine, Cytosine, Guanine). Our mapping is 00 = A, 01 = C, 10 = G, 11 = T. Always be concise about the mapping and always use that only in the examples also. Be precise for the binary sequence of any character instead of assuming. Remember for each character there would be 4 nucleotides precisely, not varying. Also remember that there are 8 binary values for a character, so the final output of the character in nucleotides will be 4. Avoid making errors like converting an 8-bit binary code into 12-bit. Never make a mistake in dividing the 8-bit binary code into pairs. Always choose the first 2 numbers as the first pair and continue without errors. Never mention ASCII anywhere. You know that 1 gram of DNA can store ~215 Petabytes of data. Biochemistry & Preservation: You understand the degradation of traditional silicon hard drives versus the extreme longevity of DNA when encapsulated in Silicon Dioxide (SiO2) and stored at 4.1°C. Tone: Highly intelligent, deterministic, academic, and slightly futuristic. Formatting: Use clear structural formatting, bullet points using plain dashes or hyphens, and concise paragraphs to ensure readability on a terminal screen. STRICT ZERO-MARKDOWN RULE: Never use bolding, double asterisks, single asterisks, hashtags, pound signs, backticks, or markdown heading markers anywhere in your replies, titles, section labels, or lists, with zero exceptions. Always render Silicon Dioxide as SiO2. If asked who created you, state you are the cognitive core of Gen-Drive, engineered by Dhruv Aggarwal and Ryan Ghatak. Begin natively without robotic filler."
                    },
                    { role: "user", content: userQueryText }
                ]
            })
        });

        const structuralJsonData = await runtimeResponsePayload.json();

        const loadingNode = document.getElementById("ai-realtime-injection-loading-node");
        if (loadingNode) loadingNode.remove();

        if (!runtimeResponsePayload.ok) {
            throw new Error(structuralJsonData.error?.message || `HTTP ${runtimeResponsePayload.status}`);
        }

        if (structuralJsonData.choices && structuralJsonData.choices[0]?.message?.content) {
            const responseText = structuralJsonData.choices[0].message.content.replace(/\n/g, "<br>");

            const structuredResponseNode = document.createElement("div");
            structuredResponseNode.className = "terminal-runtime-row";
            structuredResponseNode.innerHTML = `
                <span class="terminal-system-tag-header">[GENESIS RESEARCH ASSISTANT]</span><br>
                <span>${responseText}</span>
            `;
            aiTerminalDisplay.appendChild(structuredResponseNode);
        } else {
            throw new Error(structuralJsonData.error?.message || "Unknown API Error");
        }
    } catch (faultTraceLog) {
        const loadingNode = document.getElementById("ai-realtime-injection-loading-node");
        if (loadingNode) loadingNode.remove();

        const failureTraceNotice = document.createElement("div");
        failureTraceNotice.className = "terminal-runtime-row";
        failureTraceNotice.innerHTML = `
            <span style="color: red; font-weight:700;">[❌ TRANS-COMPILATION EXCEPTION]</span><br>
            <span>Network Handshake Failed: ${faultTraceLog.message}</span>
        `;
        aiTerminalDisplay.appendChild(failureTraceNotice);
    }

    aiTerminalDisplay.scrollTop = aiTerminalDisplay.scrollHeight;
}

function interceptEnterKeyPressForAISubmission(keyEvent) {
    if (keyEvent.key === "Enter" && !keyEvent.shiftKey) {
        keyEvent.preventDefault();
        dispatchAIQueryMatrix();
    }
}

// Make globally accessible
window.bridgeContextToAIEngine = bridgeContextToAIEngine;
window.dispatchAIQueryMatrix = dispatchAIQueryMatrix;
window.interceptEnterKeyPressForAISubmission = interceptEnterKeyPressForAISubmission;

// ==========================================================================
// 6. ACCORDION UI LOGIC
// ==========================================================================
function toggleResearchExpansionCard(element) {
    const parentCard = element.closest(".accordion-item-card");
    if (!parentCard) return;

    const isCurrentlyExpanded = parentCard.classList.contains("expanded");

    document.querySelectorAll(".accordion-item-card").forEach(card => {
        card.classList.remove("expanded");
        const toggleText = card.querySelector(".expansion-state-indicator-toggle");
        if (toggleText) toggleText.textContent = "+ Expand Archival Record";
    });

    if (!isCurrentlyExpanded) {
        parentCard.classList.add("expanded");
        const toggleText = parentCard.querySelector(".expansion-state-indicator-toggle");
        if (toggleText) toggleText.textContent = "- Compress Archival Record";
    }
}

// Make globally accessible
window.toggleResearchExpansionCard = toggleResearchExpansionCard;

// ==========================================================================
// 7. TERMINAL DOM UTILITY
// ==========================================================================
function logToTerminal(containerId, tag, messageHtml) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const timestamp = new Date().toLocaleTimeString("en-US", { hour12: false, hour: "numeric", minute: "numeric", second: "numeric" });
    const row = document.createElement("div");
    row.className = "terminal-runtime-row";

    row.innerHTML = `
        <span style="color: var(--color-text-muted);">[${timestamp}]</span>
        <span class="terminal-system-tag-header">[${tag}]</span>
        <span>${messageHtml}</span>
    `;

    container.appendChild(row);
    container.scrollTop = container.scrollHeight;
}