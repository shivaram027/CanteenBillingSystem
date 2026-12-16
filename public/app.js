const billForm = document.getElementById("billForm");
const billOutput = document.getElementById("billOutput");
const errorMessage = document.getElementById("errorMessage");
const generateButton = document.getElementById("generateButton");

function formatRupees(amount) {
  return `₹${Number(amount).toFixed(2)}`;
}

billForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorMessage.textContent = "";

  const studentName = document.getElementById("studentName").value.trim();
  const quantities = {
    "Veg biryani": Number(document.getElementById("biryaniQty").value),
    "Masala dosa": Number(document.getElementById("dosaQty").value),
    "Tea": Number(document.getElementById("teaQty").value)
  };

  if (!studentName) {
    errorMessage.textContent = "Please enter the student name.";
    return;
  }

  if (Object.values(quantities).some(qty =>
    !Number.isInteger(qty) || qty < 0 || qty > 100
  )) {
    errorMessage.textContent = "Enter a whole-number quantity from 0 to 100.";
    return;
  }

  generateButton.disabled = true;
  generateButton.textContent = "Generating...";

  try {
    const response = await fetch("/api/bills", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ studentName, quantities })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || "Unable to generate bill.");
    }

    displayBill(result.bill);
  } catch (error) {
    errorMessage.textContent = error.message;
  } finally {
    generateButton.disabled = false;
    generateButton.textContent = "Generate bill";
  }
});

function displayBill(bill) {
  billOutput.replaceChildren();

  const title = document.createElement("h2");
  title.className = "bill-title";
  title.textContent = `Bill ${bill.billId}`;
  billOutput.appendChild(title);

  const student = document.createElement("p");
  student.className = "muted";
  student.textContent = bill.studentName;
  billOutput.appendChild(student);

  bill.items.forEach(item => {
    const line = document.createElement("div");
    line.className = "bill-line";

    const description = document.createElement("span");
    description.textContent = `${item.name} × ${item.quantity}`;

    const amount = document.createElement("span");
    amount.textContent = formatRupees(item.amount);

    line.append(description, amount);
    billOutput.appendChild(line);
  });

  const divider = document.createElement("hr");
  divider.className = "bill-divider";
  billOutput.appendChild(divider);

  addTotalLine("Subtotal", bill.subtotal);
  addTotalLine("GST 5%", bill.gst);
  addTotalLine("Total", bill.total, true);

  const success = document.createElement("p");
  success.className = "success";
  success.textContent = "✓ Order saved";
  billOutput.appendChild(success);

  const newOrder = document.createElement("a");
  newOrder.className = "new-order";
  newOrder.href = "/";
  newOrder.textContent = "New order";
  newOrder.addEventListener("click", (event) => {
    event.preventDefault();
    billForm.reset();
    errorMessage.textContent = "";
    billOutput.innerHTML = '<h2>Your bill will appear here</h2><p class="muted">Enter the student name, choose quantities, and click Generate bill.</p>';
  });
  billOutput.appendChild(newOrder);
}

function addTotalLine(label, amount, isTotal = false) {
  const line = document.createElement("div");
  line.className = isTotal ? "total-line" : "bill-line";

  const labelSpan = document.createElement("span");
  labelSpan.textContent = label;

  const amountSpan = document.createElement("span");
  amountSpan.textContent = formatRupees(amount);

  line.append(labelSpan, amountSpan);
  billOutput.appendChild(line);
}