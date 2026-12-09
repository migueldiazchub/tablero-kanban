const boardSections = document.querySelectorAll(".section-content");

for (const section of boardSections) {
  new Sortable(section, {
    group: "board",
    sort: true,
    onEnd: () => {
      document.dispatchEvent(update);
    },
  });
}
