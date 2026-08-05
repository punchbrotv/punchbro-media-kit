"use strict";

const briefChecklist = [
  "Brand and exact product:",
  "Campaign goal:",
  "Deliverables and expected length:",
  "Publishing platforms:",
  "Timeline and deadline:",
  "Revision and approval process:",
  "Organic reposting rights:",
  "Paid-media or creator ad rights:",
  "Exclusivity requirements:",
  "Product and shipping terms:",
  "Budget range:"
].join("\n");

const copyButton = document.querySelector("#copy-brief");
const copyStatus = document.querySelector("#copy-status");
const year = document.querySelector("#year");

if (year) {
  year.textContent = String(new Date().getFullYear());
}

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(briefChecklist);
      copyButton.textContent = "Checklist copied";
      copyStatus.textContent = "Paste it into your email and add the campaign details.";
    } catch {
      copyStatus.textContent = briefChecklist;
    }
  });
}
