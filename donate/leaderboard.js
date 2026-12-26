/*
  Builds the leaderboard from DONATIONS (see donations.js).
  You should not need to edit this file.
*/

(function () {
  var list = document.getElementById("leaderboard");
  if (!list || typeof DONATIONS === "undefined") return;

  list.textContent = "";

  // Add up every donation per name. Money is counted in cents, so the
  // totals never drift because of rounding.
  var byName = Object.create(null);

  DONATIONS.forEach(function (entry) {
    if (!entry) return;

    var name = String(entry.name || "").trim().replace(/\s+/g, " ");
    var cents = Math.round(Number(entry.amount) * 100);
    if (!name || !isFinite(cents) || cents <= 0) return;

    var key = name.toLowerCase();
    var donor = byName[key];
    if (!donor) {
      donor = byName[key] = { name: name, cents: 0, notes: [] };
    }
    donor.cents += cents;

    var note = String(entry.note || "").trim();
    if (note && donor.notes.indexOf(note) === -1) donor.notes.push(note);
  });

  var donors = Object.keys(byName)
    .map(function (key) {
      return byName[key];
    })
    .sort(function (a, b) {
      return b.cents - a.cents || a.name.localeCompare(b.name);
    });

  if (!donors.length) {
    var empty = document.createElement("li");
    empty.className = "leader-empty";
    empty.textContent = "No donations yet. Be the first.";
    list.appendChild(empty);
    return;
  }

  function money(cents) {
    return cents % 100 === 0
      ? "$" + cents / 100
      : "$" + (cents / 100).toFixed(2);
  }

  donors.forEach(function (donor, index) {
    var row = document.createElement("li");

    var rank = document.createElement("span");
    rank.className = "rank";
    rank.textContent = index + 1;

    var who = document.createElement("span");
    who.className = "donor";
    var donorName = document.createElement("span");
    donorName.className = "donor-name";
    donorName.textContent = donor.name;
    who.appendChild(donorName);
    if (donor.notes.length) {
      var note = document.createElement("span");
      note.className = "donor-note";
      note.textContent = donor.notes.join(" · ");
      who.appendChild(note);
    }

    var amount = document.createElement("span");
    amount.className = "amount";
    amount.textContent = money(donor.cents);

    row.appendChild(rank);
    row.appendChild(who);
    row.appendChild(amount);
    list.appendChild(row);
  });

  var total = document.getElementById("leaderboard-total");
  if (total) {
    var totalCents = donors.reduce(function (sum, donor) {
      return sum + donor.cents;
    }, 0);
    total.textContent = "Total: " + money(totalCents) + " — Thanks for the support!";
    total.hidden = false;
  }
})();
