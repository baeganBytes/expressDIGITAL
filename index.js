import express from "express";

const app = express();
const port = 3000;
app.use(express.json());

let laptopData = [];
let nextId = 1;

// Buy a laptop
app.post("/buy", (req, res) => {
  const { name, price } = req.body;
  const newLaptop = { id: nextId++, name, price };
  laptopData.push(newLaptop);
  res.status(201).send(newLaptop);
});

// Get all laptops
app.get("/", (req, res) => {
  return res.status(200).send(laptopData);
});

// Get a laptop by ID
app.get("/view/:id", (req, res) => {
  const laptop = laptopData.find((l) => l.id === parseInt(req.params.id));
  if (!laptop) {
    return res.status(404).send({ error: "Laptop not found" });
  }
  return res.status(200).send(laptop);
});

// Update a laptop by ID
app.put("/update/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const laptop = laptopData.find((l) => l.id === id);
  if (!laptop) {
    res.status(404).send({ error: "Laptop not found" });
  } else {
    const { name, price } = req.body;
    laptop.name = name;
    laptop.price = price;
    res.status(200).send(laptop);
  }
});

// Delete a laptop
app.delete("/delete/:id", (req, res) => {
  const index = laptopData.findIndex((l) => l.id === parseInt(req.params.id));
  if (!index === -1) {
    res.status(404).send("Product not found!");
  }
  laptopData.splice(index, 1)
  res.status(200).send("Product is deleted!");
});

app.listen(port, () => {
  console.log(`Example server is running on http://localhost:${port}`);
});
