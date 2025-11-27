document.addEventListener("DOMContentLoaded", function () {
  const tbody = document.getElementById("tbody");

  const data = Array.from({ length: 40 }, () => ({
    status: "",
    otaq: "",
    ats: "",
    adi: "",
    novu: "",
    beynelxalq: false
  }));

  function renderTable() {
    tbody.innerHTML = "";

    data.forEach((row, i) => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td><input class="statusInput" type="text" data-i="${i}" value="${row.status}"></td>
        <td><input type="text" data-i="${i}" data-field="otaq" value="${row.otaq}"></td>
        <td><input type="text" data-i="${i}" data-field="ats" value="${row.ats}"></td>
        <td><input type="text" data-i="${i}" data-field="adi" value="${row.adi}"></td>
        <td><input type="text" data-i="${i}" data-field="novu" value="${row.novu}"></td>
        <td><input type="checkbox" data-i="${i}" data-field="beynelxalq" ${row.beynelxalq ? "checked" : ""}></td>
      `;

      tbody.appendChild(tr);
    });
  }

  function checkBlinkEffect(input) {
    const val = input.value.trim();

    input.classList.remove("blink-green", "blink-red", "blink-yellow");

    if (val === "") {
      input.classList.add("blink-red");
      return;
    }

    const number = Number(val);

    if (isNaN(number)) {
      input.classList.add("blink-red");
      return;
    }

    if (number > 0) {
      input.classList.add("blink-green");
    } else if (number < 0) {
      input.classList.add("blink-yellow");
    } else {
      input.classList.add("blink-red");
    }
  }

  document.body.addEventListener("input", function (e) {
    const i = e.target.dataset.i;
    const field = e.target.dataset.field;

    if (e.target.classList.contains("statusInput")) {
      data[i].status = e.target.value;
      checkBlinkEffect(e.target);
      return;
    }

    if (field === "beynelxalq") {
      data[i][field] = e.target.checked;
    } else {
      data[i][field] = e.target.value;
    }
  });

  document.getElementById("darkBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });

  renderTable();
});