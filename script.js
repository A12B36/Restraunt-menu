const orderForm = document.getElementById('orderForm');

orderForm.addEventListener('submit', function(e) {
    e.preventDefault(); // prevent page reload

    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const dish = document.getElementById('dish').value;

    if(name && phone && dish) {
        alert(`Thank you, ${name}! Your order for ${dish} has been successfully placed.`);
        orderForm.reset();
    } else {
        alert('Please fill all fields before submitting.');
    }
});
