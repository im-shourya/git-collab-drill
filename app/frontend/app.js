const list = document.getElementById("events");
const statusLine = document.getElementById("status");
const form = document.getElementById("add");

async function load() {
  const response = await fetch("/api/events");
  if (!response.ok) throw new Error();
  const events = await response.json();
  list.replaceChildren(
    ...events.map(({ title, date, venue }) => {
      const item = document.createElement("li");
      // textContent, never innerHTML: titles are typed by users.
      item.textContent = `${title}, ${date}, ${venue}`;
      return item;
    })
  );
  statusLine.textContent = events.length ? "" : "No events yet.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  try {
    const response = await fetch("/api/events", {
      method: "POST",
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (!response.ok) throw new Error();
    form.reset();
    await load();
  } catch {
    statusLine.textContent = "Could not add the event. Check the fields and the server.";
  }
});

load().catch(() => {
  statusLine.textContent = "Could not load events. Is the server running?";
});
