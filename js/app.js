document.addEventListener('DOMContentLoaded', () => {
    // Select all filter toggles on the Control Surface
    const filterToggles = document.querySelectorAll('.filter-toggle');

    filterToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            // Find the parent group to handle exact mechanical switching
            const parentGroup = this.closest('.filter-group');
            const siblingToggles = parentGroup.querySelectorAll('.filter-toggle');
            
            // Instantly un-snap all siblings
            siblingToggles.forEach(btn => btn.classList.remove('active'));
            
            // Instantly snap the selected toggle
            this.classList.add('active');
            
            // In a production environment, this would instantly trigger a 
            // re-render of the workbench grid without skeleton loaders.
            console.log(`SYS_CMD: Filter engaged -> ${this.dataset.filter.toUpperCase()}`);
        });
    });
});
