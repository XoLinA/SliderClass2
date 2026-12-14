class Slider {
    constructor(className, imgs, options = {}) {
        this.className = className;
        this.imgs = imgs;
        this.options = {
            dots: true,
            interval: 1000,
            autoplay: false,
            ...options
        };

        this.count = 0;
        this.timerId = null;

        this.start();
    }

    start() {
        this.elem = document.querySelector(this.className);

        if (!this.elem || this.imgs.length === 0) {
            return;
        }

        this.show();

        this.imgEl = this.elem.querySelector('img');
        this.btnPrev = this.elem.querySelector('.prev');
        this.btnNext = this.elem.querySelector('.next');
        this.btnPlay = this.elem.querySelector('.play');
        this.btnStop = this.elem.querySelector('.stop');

        this.btnPrev.addEventListener('click', (e) => this.prev(e));
        this.btnNext.addEventListener('click', (e) => this.next(e));
        this.btnPlay.addEventListener('click', (e) => this.play(e));
        this.btnStop.addEventListener('click', (e) => this.stop(e));

        if (this.options.dots) {
            this.dots = this.elem.querySelectorAll('.dot');

            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.goTo(index));
            });
        }

        this.update();

        if (this.options.autoplay) {
            this.play();
        }
    }

    show() {
        let dotsHTML = '';

        if (this.options.dots) {
            dotsHTML = `
                <div class="dots">
                    ${this.imgs.map((img, index) => `
                        <button class="dot" type="button"
                        data-index="${index}"></button>
                    `).join('')}
                </div>
            `;
        }

        this.elem.innerHTML = `
            <div class="slide">
                <img src="${this.imgs[0]}" alt="">
            </div>

            <div class="nav">
                <button class="prev" type="button" aria-label="Prev">&#10094;</button>
                <button class="next" type="button" aria-label="Next">&#10095;</button>
            </div>

            ${dotsHTML}

            <div class="controls">
                <button class="play" type="button">Play</button>
                <button class="stop" type="button">Stop</button>
            </div>
        `;
    }

    update() {
        this.imgEl.src = this.imgs[this.count];

        if (this.options.dots) {
            this.dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === this.count);
                dot.setAttribute('aria-current', index === this.count ? 'true' : 'false');
            });
        }
    }

    prev(e) {
        if (e) {
            e.preventDefault();
        }

        this.count--;

        if (this.count < 0) {
            this.count = this.imgs.length - 1;
        }

        this.update();
    }

    next(e) {
        if (e) {
            e.preventDefault();
        }

        this.count++;

        if (this.count >= this.imgs.length) {
            this.count = 0;
        }

        this.update();
    }

    goTo(index) {
        this.count = index;
        this.update();
    }

    play(e) {
        if (e) {
            e.preventDefault();
        }

        if (!this.timerId) {
            this.timerId = setInterval(() => this.next(), this.options.interval);
        }
    }

    stop(e) {
        if (e) {
            e.preventDefault();
        }

        if (this.timerId) {
            clearInterval(this.timerId);
            this.timerId = null;
        }
    }
}

const slider1 = new Slider(
    '.slider1',
    [
        'img/1.png',
        'img/2.png',
        'img/3.png',
        'img/4.png'
    ],
    {
        dots: true,
        interval: 100,
        autoplay: false
    }
);

const slider2 = new Slider(
    '.slider2',
    [
        'img/5.jpg',
        'img/6.jpg',
        'img/7.jpg'
    ],
    {
        dots: false,
        interval: 1000,
        autoplay: false
    }
);
