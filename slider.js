const statsBar = document.querySelector(".stats-bar");
const stats = document.querySelectorAll(".stat-item");

let currentIndex = 0;

function setupSlider() {

    const visibleItems = window.innerWidth <= 650 ? 1 : 2;

    statsBar.style.flexWrap = "nowrap";
    statsBar.style.justifyContent = "flex-start";
    statsBar.style.overflow = "hidden";
    statsBar.style.scrollBehavior = "smooth";

    stats.forEach(item => {
        item.style.flex = `0 0 calc(${100 / visibleItems}% - ${
            visibleItems === 2 ? 15 : 0
        }px)`;
    });

    currentIndex = 0;
    statsBar.scrollLeft = 0;
}

function moveSlider() {

    const visibleItems = window.innerWidth <= 650 ? 1 : 2;
    const maxIndex = stats.length - visibleItems;

    currentIndex++;

    if (currentIndex > maxIndex) {
        currentIndex = 0;
    }

    const itemWidth = stats[0].getBoundingClientRect().width;
    const gap = 30;

    statsBar.scrollTo({
        left: currentIndex * (itemWidth + gap),
        behavior: "smooth"
    });
}

setupSlider();

window.addEventListener("resize", setupSlider);

setInterval(moveSlider, 1500);
