test("filters items based on search term", () => {
  const items = [
    { name: "Bitcoin" },
    { name: "Ethereum" },
    { name: "Cardano" }
  ];

  const search = "eth";

  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(search)
  );

  expect(filtered.length).toBe(1);
  expect(filtered[0].name).toBe("Ethereum");
});
