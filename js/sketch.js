function setup() {

    document.querySelectorAll('.child1').forEach(el => {
        let rotation = random(-5, 5);
        el.style.transform = 'rotate(' + rotation + 'deg)';
    });

}
