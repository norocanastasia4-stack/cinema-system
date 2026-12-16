function startQuiz() {

    alert("Welcome to BLOOMÉ! 🌸 Let's choose a bouquet!");

    
    let occasion = prompt(
        "What is the occasion?\n\n" +
        "1 - Love\n" +
        "2 - Birthday\n" +
        "3 - Just because"
    );

    if (occasion === null) {
        alert("Quiz cancelled!");
        return;
    }

    
    let budget = prompt(
        "What is your budget?\n\n" +
        "1 - Up to 2500 rubles\n" +
        "2 - Up to 5000 rubles\n" +
        "3 - More than 5000 rubles"
    );

    if (budget === null) {
        alert("Quiz cancelled!");
        return;
    }

    
    let style = prompt(
        "What style do you like?\n\n" +
        "1 - Soft\n" +
        "2 - Bright\n" +
        "3 - Elegant"
    );

    if (style === null) {
        alert("Quiz cancelled!");
        return;
    }

  
    let name;
    let flowers;
    let price;
    let mood;

    if (occasion === "1" && budget === "3") {

        name = "Éclat";
        flowers = "Peonies and orchids";
        price = 8900;
        mood = "Luxury";

    } else if (occasion === "1") {

        name = "Amour";
        flowers = "Red roses";
        price = 4900;
        mood = "Romance";

    } else if (occasion === "2" && style === "2") {

        name = "Soleil";
        flowers = "Sunflowers";
        price = 2900;
        mood = "Joy";

    } else if (occasion === "2" && style === "3") {

        name = "Pureté";
        flowers = "White lilies";
        price = 3400;
        mood = "Elegance";

    } else if (budget === "1") {

        name = "Douceur";
        flowers = "Tulips";
        price = 2400;
        mood = "Tenderness";

    } else {

        name = "Soleil";
        flowers = "Sunflowers";
        price = 2900;
        mood = "Joy";
    }

    
    alert(
        "Your bouquet is ready! 🌷\n\n" +
        name + "\n" +
        "Flowers: " + flowers + "\n" +
        "Price: " + price + " rubles\n" +
        "Mood: " + mood
    );

    alert(
        "Thank you for choosing BLOOMÉ! 🌸\n\n" +
        "Address: Flower Street, 15\n" +
        "Phone: +7 (999) 123-45-67\n" +
        "Hours: 9:00 - 21:00"
    );
}


// Смещение ленты
let offset = 0;

// Получаем элементы
let sliderLine = document.querySelector('.slider-line');
let btnNext = document.getElementById('next');
let btnPrev = document.getElementById('prev');

// Функция вперёд
function SliderNext() {
    offset += 400;
    if (offset > 1200) {
        offset = 0;
    }
    sliderLine.style.left = -offset + 'px';
}

// Функция назад
function SliderPrev() {
    offset -= 400;
    if (offset < 0) {
        offset = 1200;
    }
    sliderLine.style.left = -offset + 'px';
}

// Кнопки
btnNext.addEventListener('click', SliderNext);
btnPrev.addEventListener('click', SliderPrev);

// Автопереключение каждые 3 секунды
setInterval(SliderNext, 3000);