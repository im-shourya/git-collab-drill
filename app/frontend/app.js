function formatEventDate(dateString) {
  if (typeof dateString !== "string") {
    return dateString;
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateString);

  if (!match) {
    return dateString;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);

  if (
    month < 1 ||
    month > 12 ||
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return dateString;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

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
      item.textContent = `${title}, ${formatEventDate(date)}, ${venue}`;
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
