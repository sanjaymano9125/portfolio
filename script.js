function openModal(imagePathsString) {
    var modal = document.getElementById("certModal");
    var container = document.getElementById("modalImageContainer");
    
    // Clear out old images
    container.innerHTML = "";
    
    // Show the modal overlay
    modal.style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent scrolling behind modal
    
    var images = imagePathsString.split(',');

    images.forEach(function(imgSrc) {
        imgSrc = imgSrc.trim(); 
        var imgElement = document.createElement("img");
        imgElement.src = encodeURI(imgSrc);
        imgElement.alt = "Portfolio Document or Photo";

        // Fallback for broken images
        imgElement.onerror = function() {
            this.style.display = "none"; 
            var errorMsg = document.createElement("div");
            errorMsg.className = "error-text";
            errorMsg.innerHTML = '<b>Error:</b> Could not load image "<i>' + imgSrc + '</i>". Ensure the file is in the same folder.';
            container.appendChild(errorMsg);
        };

        container.appendChild(imgElement);
    });
}

function closeModal(event) {
    // Close only if clicking the 'X', the dark background, or inside the modal container
    if (event.target.id === 'certModal' || event.target.className === 'close' || event.target.closest('.close')) {
        document.getElementById("certModal").style.display = "none";
        document.getElementById("modalImageContainer").innerHTML = ""; 
        document.body.style.overflow = "auto"; // Restore normal scrolling
    }
}