const list = document.querySelector("#starred");
const status = document.querySelector("#status");

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Couldn't load events.json (HTTP ${response.status})`);
    }
    return response.json();
  })
  .then((events) => {
    if (!Array.isArray(events) || events.length === 0) {
      status.textContent = "No starred repositories yet.";
      return;
    }

    events.forEach((event) => {
      if (!event.name || !event.starred) return; // skip incomplete entries

      const item = document.createElement("li");

      const link = document.createElement("a");
      link.href = `https://github.com/${event.name}`;
      link.textContent = event.name;

      const date = document.createElement("time");
      date.dateTime = event.starred;
      date.textContent = event.starred;

      item.append(link, " — starred ", date);
      list.appendChild(item);
    });

    status.textContent = ""; // clear "Loading…" once the list is shown
  })
  .catch((error) => {
    console.error(error);
    status.textContent = "Sorry, the starred list couldn't be loaded.";
  });