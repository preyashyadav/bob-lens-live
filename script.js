const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".animate-on-scroll").forEach((el) => observer.observe(el));

document.querySelectorAll(".copy-btn").forEach((btn) => {
  const original = btn.textContent;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy || "");
      btn.textContent = "Copied";
      btn.setAttribute("aria-label", "Copied");
      setTimeout(() => {
        btn.textContent = original || "Copy";
        btn.removeAttribute("aria-label");
      }, 2000);
    } catch {
      btn.textContent = "Copy failed";
      setTimeout(() => {
        btn.textContent = original || "Copy";
      }, 2000);
    }
  });
});

// Tabs (Section 4)
const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const tabPanels = Array.from(document.querySelectorAll(".tab-panel"));

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.tab;
    tabButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
    });
    tabPanels.forEach((p) => {
      const active =
        (target === "diff" && p.id === "tab-diff") ||
        (target === "flow" && p.id === "tab-flow") ||
        (target === "preview" && p.id === "tab-preview");
      p.classList.toggle("active", active);
    });
  });
});

// Flow node click: expand/collapse details
const flowDetailPanel = document.querySelector(".flow-detail-panel");
const flowDetailTitle = document.querySelector(".flow-detail-title");
const flowDetailSlots = {
  input: document.querySelector('[data-detail="input"]'),
  does: document.querySelector('[data-detail="does"]'),
  output: document.querySelector('[data-detail="output"]'),
};

let activeFlowNode = null;

function toggleFlowNode(node) {
  if (!flowDetailPanel || !flowDetailTitle) return;

  const isSame = activeFlowNode === node;
  if (isSame) {
    activeFlowNode = null;
    flowDetailPanel.hidden = true;
    flowDetailTitle.textContent = "Click a node to inspect input, intent, and output.";
    return;
  }

  activeFlowNode = node;
  flowDetailPanel.hidden = false;
  flowDetailTitle.textContent = "Node details";
  flowDetailSlots.input.textContent = node.dataset.input || "";
  flowDetailSlots.does.textContent = node.dataset.does || "";
  flowDetailSlots.output.textContent = node.dataset.output || "";
}

document.querySelectorAll(".flow-node").forEach((node) => {
  node.addEventListener("click", () => toggleFlowNode(node));
  node.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlowNode(node);
    }
  });
});

// Typewriter JSON (Section 6) — trigger once
const typewriterRoots = document.querySelectorAll("[data-typewriter]");
typewriterRoots.forEach((root) => {
  const target = root.querySelector("[data-typewriter-target]");
  if (!target) return;

  const fullText = target.textContent.replace(/^\s+|\s+$/g, "") + "\n";
  target.textContent = "";

  let started = false;
  const twObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || started) return;
        started = true;

        let i = 0;
        const tick = () => {
          i += 1;
          target.textContent = fullText.slice(0, i);
          if (i < fullText.length) window.requestAnimationFrame(tick);
        };
        window.requestAnimationFrame(tick);
        twObserver.disconnect();
      });
    },
    { threshold: 0.2 }
  );

  twObserver.observe(root);
});

