/**
- ==========================================================================
- GEN-DRIVE // GENESIS MASTER PROCESSING CORE ENGINE
- Architects: Dhruv Aggarwal & Ryan Ghatak
- Description: Handles DOM routing, deterministic encoding algorithms,
- asynchronous terminal logging, and AI context bridging.
- ==========================================================================
 */

// ==========================================================================
// SYSTEM STATE & GLOBAL VARIABLES
// ==========================================================================
const GENESIS_STATE = {
    isEncoding: false,
    currentRawText: "",
    currentBinaryStream: "",
    currentDNASequence: "",
    systemMemoryBuffer: 1024,
    encodingProtocol: "QUATERNARY_BASE_4"
};

// Paste your Groq demo key here locally (rotate/revoke any key shared in chat)
const PRESET_GROQ_API_KEY = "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";
let usePresetApiKey = true;

// DNA Mapping Dictionary (2-bit to Nucleotide)
const NUCLEOTIDE_MAP = {
    "00": "A", // Adenine
    "01": "C", // Cytosine
    "10": "G", // Guanine
    "11": "T"  // Thymine
};

// ==========================================================================
// SYSTEM BOOTSTRAP INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", async () => {
    console.log("%c[GEN-DRIVE CORE] SYSTEM INITIALIZED.", "color: #06b6d4; font-weight: bold;");

    initializeTabbedNavigationEngine();
    initializeKeyModeToggle();

    // Boot up the main converter terminal with a realistic delay
    await sleep(400);
    logToTerminal("local-converter-terminal-body", "SYS_BOOT", "USER MOUNTED. SECURE LOCALHOST DETECTED.");
    await sleep(300);
    logToTerminal("local-converter-terminal-body", "MEMORY", "ALLOCATING BUFFER SPACE... [OK]");
    await sleep(200);
    logToTerminal("local-converter-terminal-body", "ENGINE", "AWAITING USER PAYLOAD FOR SYNTHESIS.");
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
async function processLocalTranslationPipeline() {
    if (GENESIS_STATE.isEncoding) return; // Prevent double-clicking

    const inputArea = document.getElementById("converter-input-field");
    const drawerWrapper = document.getElementById("molecular-synthesis-drawer");
    const matrixGrid = document.getElementById("sequence-matrix-grid");
    const terminalId = "local-converter-terminal-body";
    const analyzeBtn = document.getElementById("btn-analyze");

    const rawText = inputArea ? inputArea.value.trim() : "";

    if (!rawText) {
        logToTerminal(terminalId, "ERROR", "<span style='color: var(--color-accent-red);'>ABORT: PAYLOAD BUFFER IS EMPTY.</span>");
        return;
    }

    // Lock System
    GENESIS_STATE.isEncoding = true;
    GENESIS_STATE.currentRawText = rawText;
    if (analyzeBtn) analyzeBtn.disabled = true;

    // Reveal the output drawer immediately so user sees the process starting
    if (drawerWrapper) drawerWrapper.classList.remove("element-hidden");
    if (matrixGrid) matrixGrid.innerHTML = `<span style="color: var(--color-text-muted);">[INITIALIZING MOLECULAR RENDERER...]</span>`;

    // --- PHASE 1: Data Ingestion ---
    await sleep(300);
    logToTerminal(terminalId, "INGESTION", `READING ${rawText.length} CHARACTERS INTO MEMORY.`);

    // --- PHASE 2: Binary Translation ---
    await sleep(500);
    logToTerminal(terminalId, "COMPILER", "CONVERTING CHARACTERS TO 8-BIT BINARY MATRIX.");

    let binaryStream = "";
    for (let i = 0; i < rawText.length; i++) {
        binaryStream += rawText.charCodeAt(i).toString(2).padStart(8, "0");
    }
    GENESIS_STATE.currentBinaryStream = binaryStream;

    const binarySnippet = binaryStream.length > 40 ? binaryStream.substring(0, 40) + "..." : binaryStream;
    logToTerminal(terminalId, "STREAM", `<div class="terminal-nested-data-block">${binarySnippet}</div>`);

    // --- PHASE 3: Deterministic DNA Mapping ---
    await sleep(600);
    logToTerminal(terminalId, "SYNTHESIS", "MAPPING BINARY PAIRS TO NUCLEOTIDE BASES (A, T, C, G).");

    let dnaSequence = "";
    for (let i = 0; i < binaryStream.length; i += 2) {
        const pair = binaryStream.substring(i, i + 2);
        dnaSequence += NUCLEOTIDE_MAP[pair] || "";
    }
    GENESIS_STATE.currentDNASequence = dnaSequence;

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

    // Unlock System & Enable AI Bridge
    GENESIS_STATE.isEncoding = false;
    if (analyzeBtn) analyzeBtn.disabled = false;
}

// Make globally accessible
window.processLocalTranslationPipeline = processLocalTranslationPipeline;

// ==========================================================================
// 4. SYSTEM WIPE & RESET
// ==========================================================================
function wipeConverterWorkspace() {
    if (GENESIS_STATE.isEncoding) return;

    const inputField = document.getElementById("converter-input-field");
    const drawerWrapper = document.getElementById("molecular-synthesis-drawer");
    const matrixGrid = document.getElementById("sequence-matrix-grid");
    const analyzeBtn = document.getElementById("btn-analyze");

    if (inputField) inputField.value = "";
    if (drawerWrapper) drawerWrapper.classList.add("element-hidden");
    if (matrixGrid) matrixGrid.innerHTML = "";
    if (analyzeBtn) analyzeBtn.disabled = true;

    GENESIS_STATE.currentRawText = "";
    GENESIS_STATE.currentBinaryStream = "";
    GENESIS_STATE.currentDNASequence = "";

    handleLiveCharacterCounter();
    logToTerminal("local-converter-terminal-body", "SYS_WIPE", "<span style='color: var(--color-accent-amber);'>MEMORY BUFFERS PURGED. STANDBY.</span>");
}

// Make globally accessible
window.wipeConverterWorkspace = wipeConverterWorkspace;

// ==========================================================================
// 5. AI RESEARCH ASSISTANT BRIDGE (USING GROQ API)
// ==========================================================================
function sanitizeApiKey(rawKey) {
    return typeof rawKey === "string" ? rawKey.replace(/[^\x20-\x7E]/g, "").trim() : "";
}

function initializeKeyModeToggle() {
    const keyInput = document.getElementById("gemini-api-key-input");
    if (!keyInput || document.getElementById("genesis-key-mode-bar")) return;

    const cleanPreset = sanitizeApiKey(PRESET_GROQ_API_KEY);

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
            keyInput.value = cleanPreset || "................";
            keyInput.placeholder = "Pre-installed API key";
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
    const cleanPresetKey = sanitizeApiKey(PRESET_GROQ_API_KEY);
    const cleanApiKey = usePresetApiKey ? cleanPresetKey : cleanCustomKey;

    if (!userQueryText || !cleanApiKey) {
        const reason = !userQueryText
            ? "Missing query."
            : (usePresetApiKey ? "Pre-installed key is empty." : "Enter a custom API key first.");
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
        const requestEndpointUrl = "https://api.groq.com/openai/v1/chat/completions";

        const runtimeResponsePayload = await fetch(requestEndpointUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${cleanApiKey}`
            },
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