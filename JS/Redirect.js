function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}


function RandomRedirect() {
    const random = getRandomInt(2);

    if (random === 0) {
        window.location.href = "../Pages/404.html";
    } else {
        window.location = "../Pages/503.html";
    }
}