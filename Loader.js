window.addEventListener("load", function () {
    var loaderwrapper = this.document.querySelector(".wrapper");
    if (loaderwrapper) {
        loaderwrapper.style.transition = "opacity 0.5s ease";
        loaderwrapper.style.opacity = "0";
        setTimeout(function () {
            loaderwrapper.style.display = "none";
            
        }, 500);
        
    }
    
});