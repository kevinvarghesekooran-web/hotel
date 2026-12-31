/* =========================================================
   Aurelia Haven v2 - Add-ons & Tax Calculation
   ========================================================= */
function renderAddonsUI(containerId, onChangeCallback) {
  const el = document.getElementById(containerId);
  if (!el) return;
  el.innerHTML = ADDONS.map(a => `
    <div class="addon-item">
      <label>
        <input type="checkbox" class="addon-checkbox" value="${a.id}" />
        <span>${a.label}</span>
      </label>
      <strong>+$${a.price}${a.perNight ? '/night' : ''}</strong>
    </div>
  `).join('');

  el.querySelectorAll('.addon-checkbox').forEach(cb => cb.addEventListener('change', onChangeCallback));
}

function getSelectedAddonIds() {
  return Array.from(document.querySelectorAll('.addon-checkbox:checked')).map(cb => cb.value);
}

function calculatePriceBreakdown(roomPrice, nights, addonIds) {
  const roomSubtotal = roomPrice * nights;
  let addonsTotal = 0;
  const selectedLabels = [];

  addonIds.forEach(id => {
    const addon = ADDONS.find(a => a.id === id);
    if (!addon) return;
    addonsTotal += addon.perNight ? addon.price * nights : addon.price;
    selectedLabels.push(addon.label);
  });

  const subtotal = roomSubtotal + addonsTotal;
  const tax = Math.round(subtotal * TAX_RATE);
  const totalPrice = subtotal + tax;

  return { roomSubtotal, addonsTotal, subtotal, tax, totalPrice, selectedLabels };
}
