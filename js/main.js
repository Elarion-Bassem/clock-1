function updateClock(){
    const now = new Date();
    const seconds = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();

    document.querySelector(".second").style.transform = `translate(-50%, -100%) rotate(${seconds * 6}deg)`
    document.querySelector(".minute").style.transform = `translate(-50%, -100%) rotate(${minutes * 6}deg)`
    document.querySelector(".hour").style.transform = `translate(-50%, -100%) rotate(${hours * 30 + minutes / 2}deg)`

}
setInterval(updateClock, 1000);
updateClock();
