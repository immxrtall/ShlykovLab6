
let currentTimer = null;

function showImage(imgName) {
    
    if (currentTimer !== null) {
        clearInterval(currentTimer);
        currentTimer = null;
    }

    var div = document.getElementById("content");
    
    
    div.innerHTML = "<img id='catImg' src='" + imgName + "'>";
    
    var img = document.getElementById("catImg");
    
   
    img.style.top = "-150px";
    img.style.position = "relative";
    
    var pos = -150;
    
    
    currentTimer = setInterval(function() {
        if (pos >= 0) {
            clearInterval(currentTimer);
            currentTimer = null;
        } else {
            pos += 5;
            img.style.top = pos + "px";
        }
    }, 20);
}