document.addEventListener('DOMContentLoaded', () => {
    const saveBtn = document.getElementById('saveBtn');
    
    // 1. Load data from LocalStorage when page opens
    const fields = ['firstName', 'lastName', 'birthDate', 'userEmail', 'userPass'];
    
    fields.forEach(field => {
        const savedValue = localStorage.getItem(field);
        if (savedValue) {
            document.getElementById(field).value = savedValue;
        }
    });

    // 2. Save data when "Save Changes" is clicked
    saveBtn.addEventListener('click', () => {
        fields.forEach(field => {
            const value = document.getElementById(field).value;
            localStorage.setItem(field, value);
        });

        alert("Profile Updated Successfully!");
        
        // Optional: Update the header/sidebar name instantly
        const fName = document.getElementById('firstName').value;
        if(fName) document.querySelector('.sidebar h3').innerText = fName;
    });
});