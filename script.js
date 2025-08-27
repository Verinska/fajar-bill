$(document).ready(function () {
  // Set waktu saat ini
  setCurrentDateTime();

  // Handle form submit
  $("#itemForm").on("submit", function (e) {
    e.preventDefault();
    addItem();
  });

  // Handle transaction form submit
  $("#transactionForm").on("submit", function (e) {
    e.preventDefault();
    updateTransactionInfo();
  });

  // Handle store form submit
  $("#storeForm").on("submit", function (e) {
    e.preventDefault();
    updateStoreInfo();
  });
});

function addItem() {
  const name = $("#itemName").val();
  const qty = parseInt($("#itemQty").val());
  const price = parseInt($("#itemPrice").val());
  const note = $("#itemNote").val();
  const total = qty * price;

  const itemHtml = `
                <div class="item">
                    <div class="item-name">${name}</div>
                    <div class="item-details">
                        <span>${qty}x</span>
                        <span>${formatCurrency(price)}</span>
                        <span>${formatCurrency(total)}</span>
                    </div>
                    ${note ? `<div class="item-note">${note}</div>` : ""}
                </div>
            `;

  $("#itemsList").append(itemHtml);
  updateGrandTotal();
  clearForm();
}

function clearItems() {
  $("#itemsList").empty();
  updateGrandTotal();
}

function clearForm() {
  $("#itemForm")[0].reset();
}

function updateGrandTotal() {
  let grandTotal = 0;
  $(".item-details").each(function () {
    const totalText = $(this).find("span:last").text();
    const total = parseInt(totalText.replace(/\./g, ""));
    grandTotal += total;
  });
  $("#grandTotal").text(formatCurrency(grandTotal));
}

function formatCurrency(amount) {
  return amount.toLocaleString("id-ID");
}

function setCurrentDateTime() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");

  const datetimeLocal = `${year}-${month}-${day}T${hours}:${minutes}`;
  $("#orderTimeInput").val(datetimeLocal);

  updateDisplayTime();
}

function updateDisplayTime() {
  const dateTimeValue = $("#orderTimeInput").val();
  if (dateTimeValue) {
    const date = new Date(dateTimeValue);
    const options = {
      hour: "2-digit",
      minute: "2-digit",
      day: "2-digit",
      month: "short",
    };
    const timeString = date.toLocaleString("id-ID", options);
    $("#orderTime").text(timeString);
  }
}

function updateTransactionInfo() {
  const orderNumber = $("#orderNumberInput").val();
  const orderCode = $("#orderCodeInput").val();
  const customerName = $("#customerNameInput").val();

  $("#orderNumber").text(orderNumber);
  $("#orderCode").text(orderCode);
  $("#customerName").text(customerName);
  updateDisplayTime();
}

function updateStoreInfo() {
  const storeName = $("#storeNameInput").val();
  const address1 = $("#address1Input").val();
  const address2 = $("#address2Input").val();

  $("#storeName").text(storeName);
  $("#address1").text(address1);
  $("#address2").text(address2);
}

function saveAsPDF() {
  window.print();
}
