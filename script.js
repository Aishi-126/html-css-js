document.addEventListener('DOMContentLoaded', () => {

    const swiper = new Swiper('.swiper-container', {
        loop: true,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        grabCursor: true,
        allowTouchMove: true,
        breakpoints: {
            640: {
                slidesPerView: 1,
                spaceBetween: 20
            }
        }
    });

    const addTextBtn = document.getElementById('addTextBtn');
    const nextPageBtn = document.getElementById('nextPageBtn');
    const fontFamilySelect = document.getElementById('fontFamily');
    const fontSizeInput = document.getElementById('fontSize');
    const fontColorInput = document.getElementById('fontColor');
    const textAlignBtns = document.querySelectorAll('.text-align-btn');

    let activeTextElement = null;

    const handleTextSelection = (event) => {
        const clickedElement = event.target.closest('.text-container');

        document.querySelectorAll('.swiper-slide .text-container').forEach(el => el.classList.remove('active'));

        if (clickedElement) {
            clickedElement.classList.add('active');
            activeTextElement = clickedElement;

            const text = activeTextElement.querySelector('.text-content');
            fontFamilySelect.value = text.style.fontFamily.replace(/['"]+/g, '') || fontFamilySelect.options[0].value;
            fontSizeInput.value = parseInt(text.style.fontSize) || 20;
            fontColorInput.value = text.style.color || '#ffffff';
        } else {
            activeTextElement = null;
        }
    };

    document.body.addEventListener('click', handleTextSelection);

    const makeDraggable = (element) => {
        let isDragging = false;
        let offsetX, offsetY;
        let parentRect;

        const onMouseDown = (e) => {
            if (e.target.className.toLowerCase() !== 'text-content') return;
            isDragging = true;
            offsetX = e.clientX - element.offsetLeft;
            offsetY = e.clientY - element.offsetTop;
            parentRect = element.parentElement.getBoundingClientRect();
            element.style.cursor = 'grabbing';
            element.querySelector('.text-content').style.userSelect = 'none';
        };

        const onMouseMove = (e) => {
            if (!isDragging) return;
            e.preventDefault();

            let newLeft = e.clientX - offsetX;
            let newTop = e.clientY - offsetY;

            const elementRect = element.getBoundingClientRect();
            newLeft = Math.max(0, Math.min(newLeft, parentRect.width - elementRect.width));
            newTop = Math.max(0, Math.min(newTop, parentRect.height - elementRect.height));

            element.style.left = `${newLeft}px`;
            element.style.top = `${newTop}px`;
        };

        const onMouseUp = () => {
            isDragging = false;
            element.style.cursor = 'grab';
            element.querySelector('.text-content').style.userSelect = 'text';
        };

        element.addEventListener('mousedown', onMouseDown);
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup', onMouseUp);

        element.addEventListener('touchstart', (e) => {
            const touch = e.touches[0];
            if (touch.target.className.toLowerCase() !== 'text-content') return;
            isDragging = true;
            offsetX = touch.clientX - element.offsetLeft;
            offsetY = touch.clientY - element.offsetTop;
            parentRect = element.parentElement.getBoundingClientRect();
            element.style.cursor = 'grabbing';
            element.querySelector('.text-content').style.userSelect = 'none';
        });

        document.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            e.preventDefault();
            const touch = e.touches[0];

            let newLeft = touch.clientX - offsetX;
            let newTop = touch.clientY - offsetY;

            const elementRect = element.getBoundingClientRect();
            newLeft = Math.max(0, Math.min(newLeft, parentRect.width - elementRect.width));
            newTop = Math.max(0, Math.min(newTop, parentRect.height - elementRect.height));

            element.style.left = `${newLeft}px`;
            element.style.top = `${newTop}px`;
        });

        document.addEventListener('touchend', () => {
            isDragging = false;
            element.style.cursor = 'grab';
            element.querySelector('.text-content').style.userSelect = 'text';
        });
    };

    fontFamilySelect.addEventListener('change', (e) => {
        if (activeTextElement) {
            activeTextElement.querySelector('.text-content').style.fontFamily = e.target.value;
        }
    });

    fontSizeInput.addEventListener('input', (e) => {
        if (activeTextElement) {
            activeTextElement.querySelector('.text-content').style.fontSize = `${e.target.value}px`;
        }
    });

    fontColorInput.addEventListener('input', (e) => {
        if (activeTextElement) {
            activeTextElement.querySelector('.text-content').style.color = e.target.value;
        }
    });

    textAlignBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (activeTextElement) {
                activeTextElement.querySelector('.text-content').style.textAlign = e.currentTarget.dataset.align;
            }
        });
    });

    addTextBtn.addEventListener('click', () => {
        const activeSlide = swiper.slides[swiper.activeIndex];
        const newTextContainer = document.createElement('div');
        newTextContainer.className = 'text-container active';
        newTextContainer.style.top = '50%';
        newTextContainer.style.left = '50%';
        newTextContainer.style.transform = 'translate(-50%, -50%)';

        const newTextParagraph = document.createElement('p');
        newTextParagraph.contentEditable = true;
        newTextParagraph.className = 'text-content';
        newTextParagraph.textContent = 'New Text';

        newTextContainer.appendChild(newTextParagraph);
        activeSlide.appendChild(newTextContainer);

        makeDraggable(newTextContainer);

        document.querySelectorAll('.swiper-slide .text-container').forEach(el => el.classList.remove('active'));
        newTextContainer.classList.add('active');
        activeTextElement = newTextContainer;
    });

    const nextButton = document.querySelector('.swiper-button-next');
    if (nextButton) {
        nextButton.addEventListener('click', () => {
            swiper.slideNext();
        });
    }

    const prevButton = document.querySelector('.swiper-button-prev');
    if (prevButton) {
        prevButton.addEventListener('click', () => {
            swiper.slidePrev();
        });
    }

    swiper.on('init', () => {
        const slides = document.querySelectorAll('.swiper-slide');
        slides.forEach(slide => {
            const textContainers = slide.querySelectorAll('.text-container');
            textContainers.forEach(container => {
                makeDraggable(container);
            });
        });
    });

    swiper.on('resize', () => {
        swiper.update();
    });
});
