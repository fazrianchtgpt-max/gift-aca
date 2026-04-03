// script.js

document.addEventListener('DOMContentLoaded', () => {
    buildFlowers();

    const bloomBtn = document.getElementById('bloomBtn');
    const flowers = document.querySelectorAll('.flower-wrapper');
    const messageBox = document.getElementById('messageBox');
    
    bloomBtn.addEventListener('click', () => {
        // Hide button
        bloomBtn.classList.add('hidden');
        
        // Change text
        const title = document.querySelector('.title');
        const subtitle = document.querySelector('.subtitle');
        title.innerHTML = 'Ini Untukmu... <br> 💖';
        subtitle.innerHTML = 'Semoga hari-harimu selalu indah seperti bunga yang mekar ini.';
        
        // Bloom flowers with delay
        flowers.forEach((flower, index) => {
            setTimeout(() => {
                flower.classList.add('show');
                
                // Add specific animation to petals after showing
                setTimeout(() => {
                    const petals = flower.querySelectorAll('.petal-animate');
                    petals.forEach((p, i) => {
                        p.style.transform = p.dataset.transformFinal;
                    });
                }, 500);

            }, index * 800); // 800ms cascade
        });

        // Start falling petals
        startFallingPetals();
    });
});

function buildFlowers() {
    // 1. Gerbera
    const gerbera = document.querySelector('.gerbera');
    const numGerberaPetals = 40;
    for (let i = 0; i < numGerberaPetals; i++) {
        const petal = document.createElement('div');
        petal.classList.add('gerbera-petal', 'petal-animate');
        const angle = (360 / numGerberaPetals) * i;
        petal.style.transform = `rotate(${angle}deg)`;
        
        // For animation, we expand their length or scale
        // Store target transform
        petal.dataset.transformFinal = `rotate(${angle}deg) scaleY(1)`;
        petal.style.transform = `rotate(${angle}deg) scaleY(0)`; // starting hidden
        petal.style.transition = 'transform 2s ease-in-out, opacity 2s ease';
        
        gerbera.appendChild(petal);
    }
    
    // 2. Rose
    const rose = document.querySelector('.rose');
    const numRosePetals = 12;
    for (let i = 0; i < numRosePetals; i++) {
        const petal = document.createElement('div');
        petal.classList.add('rose-petal', 'petal-animate');
        
        const angle = i * (360 / numRosePetals);
        // Smaller petals in the middle 
        const scale = 1 - (i * 0.05); 
        const translate = 10 - i * 0.5;
        
        petal.dataset.transformFinal = `rotate(${angle}deg) translateY(-${translate}px) scale(${scale})`;
        petal.style.transform = `rotate(${angle}deg) translateY(0) scale(0)`;
        petal.style.transition = `transform ${2 + (i*0.1)}s ease-out, opacity 2s ease`;
        
        petal.style.zIndex = numRosePetals - i;
        
        // Alternate colors slightly for depth
        if (i % 2 === 0) {
            petal.style.background = 'radial-gradient(circle at top, #ff0844, #ffb199)';
        }
        
        rose.appendChild(petal);
    }
    const center = document.createElement('div');
    center.classList.add('rose-center');
    rose.appendChild(center);

    // 3. Lily
    const lily = document.querySelector('.lily');
    const numLilyPetals = 6;
    for (let i = 0; i < numLilyPetals; i++) {
        const petal = document.createElement('div');
        petal.classList.add('lily-petal', 'petal-animate');
        
        const angle = i * 60;
        petal.dataset.transformFinal = `rotate(${angle}deg) scaleX(1) rotateX(20deg)`;
        petal.style.transform = `rotate(${angle}deg) scaleX(0.1) rotateX(0deg)`;
        petal.style.transition = 'transform 2.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        
        lily.appendChild(petal);
    }
    
    // Lily stamen
    for(let i=0; i<5; i++){
        const stamen = document.createElement('div');
        stamen.classList.add('lily-stamen');
        stamen.style.transform = `rotate(${-20 + (i*10)}deg)`;
        lily.appendChild(stamen);
    }
}

function startFallingPetals() {
    const container = document.getElementById('petalsContainer');
    
    setInterval(() => {
        const petal = document.createElement('div');
        petal.classList.add('falling-petal');
        
        // Randomize
        const size = Math.random() * 15 + 10;
        const left = Math.random() * 100;
        const duration = Math.random() * 5 + 5;
        const delay = Math.random() * 2;
        
        petal.style.width = `${size}px`;
        petal.style.height = `${size}px`;
        petal.style.left = `${left}vw`;
        petal.style.animationDuration = `${duration}s`;
        petal.style.animationDelay = `${delay}s`;
        
        const colors = [
            'linear-gradient(135deg, #ff9a9e, #fecbef)',
            'linear-gradient(135deg, #ff0844, #ffb199)',
            'linear-gradient(135deg, #fdfbfb, #ebedee)'
        ];
        petal.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(petal);
        
        // Remove after animation completes
        setTimeout(() => {
            petal.remove();
        }, (duration + delay) * 1000);
        
    }, 300);
}
