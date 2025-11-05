// --- Inventory System ---

// Get DOM elements
const applyButton = document.getElementById('applybtn') // Button to display inventory items in container
const itemForm = document.getElementById('itemForm'); // Form for adding/updating items
const inventoryTable = document.getElementById('inventoryTable'); // Table to display inventory
const searchBox = document.getElementById('searchBox'); // Search input
let inventory = JSON.parse(localStorage.getItem('inventory')) || []; // Load inventory from localStorage or empty array
const container = document.getElementById('itemsContainer'); // Container to show applied inventory items

// --- Render Inventory Table ---
function renderInventory(items = inventory) {
  inventoryTable.innerHTML = ''; // Clear existing table rows

  if (items.length === 0) {
    // Show message if no items are found
    inventoryTable.innerHTML = `
      <tr><td colspan="6" class="py-4 text-gray-500">No items found.</td></tr>   
    `;
    return;
  } else {
    // Show Apply button if there are items
    applyButton.classList.remove('hidden');
  }

  // Loop through items and create table rows
  items.forEach((item, index) => {
    const row = document.createElement('tr');
    row.className = 'border-b hover:bg-gray-50 transition';

    row.innerHTML = `
      <td class="py-2 px-4 border">${index + 1}</td>
      <td class="py-2 px-4 border">${item.name}</td>
      <td class="py-2 px-4 border">${item.qty}</td>
      <td class="py-2 px-4 border">$${item.price.toFixed(2)}</td>
      <td class="py-2 px-4 border">$${(item.qty * item.price).toFixed(2)}</td>
      <td class="py-2 px-4 border">
        <button onclick="editItem(${item.id})" class="bg-yellow-400 px-3 py-1 rounded-md hover:bg-yellow-500">Edit</button>
        <button onclick="deleteItem(${item.id})" class="bg-red-500 px-3 py-1 text-white rounded-md hover:bg-red-600">Delete</button>
      </td>
    `;
    inventoryTable.appendChild(row); // Add row to table
  });
}

// --- Add or Edit Item ---
itemForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Prevent default form submission

  // Get values from form
  const id = document.getElementById('itemId').value;
  const name = document.getElementById('itemName').value.trim();
  const qty = parseInt(document.getElementById('itemQty').value);
  const price = parseFloat(document.getElementById('itemPrice').value);

  // Validate inputs
  if (!name || qty <= 0 || price < 0) {
    alert('Please enter valid details.');
    return;
  }

  if (id) {
    // Update existing item
    const index = inventory.findIndex(i => i.id === parseInt(id));
    inventory[index] = { id: parseInt(id), name, qty, price };
  } else {
    // Add new item
    inventory.push({
      id: Date.now(), // Unique ID
      name,
      qty,
      price
    });
  }

  // Save inventory to localStorage and re-render table
  localStorage.setItem('inventory', JSON.stringify(inventory));
  renderInventory();
  itemForm.reset(); // Clear form fields
  document.getElementById('itemId').value = ''; // Reset hidden id field
  itemForm.querySelector('button').textContent = 'Add Item'; // Reset button text
});

// --- Edit Item ---
function editItem(id) {
  const item = inventory.find(i => i.id === id);
  // Populate form with existing item data
  document.getElementById('itemId').value = item.id;
  document.getElementById('itemName').value = item.name;
  document.getElementById('itemQty').value = item.qty;
  document.getElementById('itemPrice').value = item.price;
  itemForm.querySelector('button').textContent = 'Update Item'; // Change button text for editing
}

// --- Delete Item ---
function deleteItem(id) {
  if (confirm('Are you sure you want to delete this item?')) {
    // Remove item from inventory
    inventory = inventory.filter(i => i.id !== id);
    localStorage.setItem('inventory', JSON.stringify(inventory)); // Save changes
    renderInventory(); // Re-render table
  }
}

// --- Search Items ---
searchBox.addEventListener('input', (e) => {
  const term = e.target.value.toLowerCase();
  // Filter items based on search term
  const filtered = inventory.filter(i =>
    i.name.toLowerCase().includes(term)
  );
  renderInventory(filtered); // Render filtered items
});

// --- Handle Apply Button Click ---
applyButton.addEventListener('click', () => {
  container.innerHTML = ''; // Clear container before adding items

  if (inventory.length === 0) {
    console.log('Inventory is empty');
    applyButton.classList.add('hidden'); // Hide Apply button if inventory is empty
    return;
  }

  // Loop through inventory and display each item in container
  inventory.forEach((item) => {
    const div = document.createElement('div');
    div.className = 'bg-white border border-gray-200 rounded-lg p-5 text-center hover:shadow-lg transition';
    div.innerHTML = `<h3 class="text-lg font-medium text-gray-800">${item.name}</h3>`;
    container.appendChild(div);
  });

  // Extra check to hide button if no items are rendered
  if (items.length === 0 && container.inventory == '') {
    console.log(inventory);
    applyButton.classList.add('hidden');
  }
});

// --- Initial Render ---
renderInventory(); // Display inventory when page loads
