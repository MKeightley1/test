document.getElementById("run").addEventListener("click", async () => {
  const output = document.getElementById("output");
  output.textContent = "Processing...";

  try {
    // Simulate a POST body being parsed
    const body = JSON.parse(document.getElementById("input").value);

    // Here we’d normally decrypt; for demo, assume encrypted = URL
    const url = body.encrypted;
    const regexes = body.regexes || [];

    // Fetch the URL data (note: must allow CORS)
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    const text = await response.text();

    // Apply regexes
    const results = regexes.map((pattern) => {
      const re = new RegExp(pattern, "g");
      const matches = [...text.matchAll(re)].map((m) => m[1] || m[0]);
      return { pattern, matches };
    });

    // Show JSON output
    output.textContent = JSON.stringify({ url, results }, null, 2);
  } catch (err) {
    output.textContent = JSON.stringify({ error: err.message }, null, 2);
  }
});
