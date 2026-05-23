function analyzeIssue() {
  const issue = document.getElementById("issueInput").value.toLowerCase();

  const categoryElement = document.getElementById("category");
  const priorityElement = document.getElementById("priority");
  const stepElement = document.getElementById("step");
  const resultBox = document.getElementById("result");

  let category = "General IT Support";
  let priority = "Medium";
  let step = "Gather more details from the user and document the issue.";

  if (issue.includes("wifi") || issue.includes("internet") || issue.includes("network")) {
    category = "Network Issue";
    priority = "High";
    step = "Check Wi-Fi connection, restart the router if appropriate, and verify IP/DNS settings.";
  } 
  else if (issue.includes("password") || issue.includes("login") || issue.includes("account")) {
    category = "Account/Login Issue";
    priority = "High";
    step = "Verify the user's identity and guide them through password reset or account recovery.";
  } 
  else if (issue.includes("printer") || issue.includes("print")) {
    category = "Printer Issue";
    priority = "Medium";
    step = "Check printer power, connection, paper, ink/toner, and default printer settings.";
  } 
  else if (issue.includes("slow") || issue.includes("freezing") || issue.includes("lag")) {
    category = "Performance Issue";
    priority = "Medium";
    step = "Check running programs, restart the device, and review storage/memory usage.";
  } 
  else if (issue.includes("install") || issue.includes("software") || issue.includes("app")) {
    category = "Software Issue";
    priority = "Medium";
    step = "Confirm system requirements, permissions, and whether the software installer is valid.";
  } 
  else if (issue.includes("screen") || issue.includes("keyboard") || issue.includes("mouse") || issue.includes("hardware")) {
    category = "Hardware Issue";
    priority = "Medium";
    step = "Check physical connections, test another device if possible, and document symptoms.";
  }

  categoryElement.textContent = category;
  priorityElement.textContent = priority;
  stepElement.textContent = step;

  resultBox.classList.remove("hidden");
}