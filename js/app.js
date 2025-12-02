document.addEventListener('DOMContentLoaded', ()=>{
  const btn = document.getElementById('calc-btn');
  const resultBox = document.getElementById('calc-result');
  const resultText = document.getElementById('result-text');
  if(!btn) return;
  btn.addEventListener('click', ()=>{
    const distance = parseFloat(document.getElementById('distance').value) || 0;
    const consumption = parseFloat(document.getElementById('consumption').value) || 0;
    const fuelPrice = parseFloat(document.getElementById('fuelPrice').value) || 0;
    const people = parseInt(document.getElementById('people').value) || 1;
    const liters = (distance * consumption) / 100;
    const total = liters * fuelPrice;
    const perPerson = total / Math.max(1, people);
    resultText.innerHTML = `Becsült üzemanyag: <strong>${liters.toFixed(2)} l</strong><br>`+
      `Teljes költség: <strong>${total.toFixed(0)} Ft</strong><br>`+
      `Személyenként: <strong>${perPerson.toFixed(0)} Ft</strong>`;
    resultBox.classList.remove('hidden');
  });
});