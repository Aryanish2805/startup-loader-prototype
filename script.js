document.addEventListener("DOMContentLoaded", () => {
    let loaderWrapper = document.getElementById("loader-wrapper");
    let mainContent = document.getElementById("main-content");
    let progressBar = document.getElementById("progress-bar");
    let reloadBtn = document.getElementById("reload-btn");

    function simulateLoading() {
        // Reset everything
        loaderWrapper.classList.remove("fade-out");
        mainContent.classList.remove("visible");
        mainContent.classList.add("hidden");
        progressBar.style.transition = "none";
        progressBar.style.width = "0%";
        
        // Force reflow
        void progressBar.offsetWidth;
        
        // Start animation
        let duration = 2500; // 2.5 seconds match requirements
        progressBar.style.transition = `width ${duration}ms linear`;
        progressBar.style.width = "100%";

        setTimeout(() => {
            // Hide Loader
            loaderWrapper.classList.add("fade-out");
            
            // Wait for fade out transition (0.8s) before hiding completely
            setTimeout(() => {
                mainContent.classList.remove("hidden");
                
                // Small delay to ensure the browser registers the display:block before running opacity transition
                setTimeout(() => {
                    mainContent.classList.add("visible");
                }, 50);
            }, 800);
        }, duration);
    }

    // Run the loader process
    simulateLoading();

    // Replay process when clicking reload
    reloadBtn.addEventListener("click", simulateLoading);
});
