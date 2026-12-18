// Basketball Equipment: ball size
function showBallSize() {
    let size = document.getElementById('ballCategory').value;
    if (size === '') {
        document.getElementById('ballResult').textContent = 'Select a category to see the suggested size.';
    } else {
        document.getElementById('ballResult').textContent = 'Suggested basketball: Size ' + size;
    }
}

// Basketball Attire: clothing advice
function showAttire() {
    let court = document.getElementById('courtType').value;
    let advice = '';
    if (court === 'indoor') {
        advice = 'Choose breathable clothing and clean indoor basketball shoes.';
    } else if (court === 'outdoor') {
        advice = 'Choose comfortable sportswear and shoes with durable outsoles.';
    } else if (court === 'hot') {
        advice = 'Wear lightweight clothing, take breaks and drink water regularly.';
    } else {
        advice = 'Choose an environment for clothing tips.';
    }
    document.getElementById('attireAdvice').textContent = advice;
}

// Basketball Attire: clothing material quiz
function checkMaterial(material) {
    if (material === 'mesh') {
        document.getElementById('materialFeedback').textContent = 'Correct! Polyester mesh is lightweight and breathable.';
    } else {
        document.getElementById('materialFeedback').textContent = 'Try again. Choose a lightweight and breathable material.';
    }
}

// Back to top on all pages
function goToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}
