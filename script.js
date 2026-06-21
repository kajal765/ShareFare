const billInput = document.getElementById('bill');
const tipInput = document.getElementById('tip');
const peopleInput = document.getElementById('people');

const tipPerPersonDisplay = document.getElementById('tip-per-person');
const totalPerPersonDisplay = document.getElementById('total-per-person');

function calculateSplit() {
    const bill = parseFloat(billInput.value) || 0;
    const tipPercent = parseFloat(tipInput.value) || 0;
    const people = parseInt(peopleInput.value) || 1;

    // Safety check for people count
    if (people < 1) {
        tipPerPersonDisplay.innerText = "$0.00";
        totalPerPersonDisplay.innerText = "$0.00";
        return;
    }

    const totalTip = bill * (tipPercent / 100);
    const totalBill = bill + totalTip;

    const tipPerPerson = totalTip / people;
    const totalPerPerson = totalBill / people;

    tipPerPersonDisplay.innerText = `$${tipPerPerson.toFixed(2)}`;
    totalPerPersonDisplay.innerText = `$${totalPerPerson.toFixed(2)}`;
}

// Run the function every time a user changes any number
billInput.addEventListener('input', calculateSplit);
tipInput.addEventListener('input', calculateSplit);
peopleInput.addEventListener('input', calculateSplit);
