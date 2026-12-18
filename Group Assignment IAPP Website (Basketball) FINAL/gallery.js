// 1. Get lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxContent = document.getElementById("lightboxContent");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

// Convert any YouTube URL into an embed URL
function getYouTubeEmbedUrl(url) {
    if (!url) return "";
    if (url.includes("youtube.com/embed/")) {
        return url.includes("autoplay=1") ? url : url + "?autoplay=1";
    }
    if (url.includes("youtu.be/")) {
        const id = url.split("youtu.be/")[1].split(/[?&]/)[0];
        return `https://www.youtube.com/embed/${id}?autoplay=1`;
    }
    if (url.includes("youtube.com/watch")) {
        try {
            const params = new URL(url).searchParams;
            const id = params.get("v");
            if (id) return `https://www.youtube.com/embed/${id}?autoplay=1`;
        } catch (e) {
            return url;
        }
    }
    return url;
}

// 2. PHOTO clicks
document.querySelectorAll(".clickable-media").forEach(function (img) {
    img.addEventListener("click", function () {
        lightboxContent.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
        lightboxCaption.textContent = img.alt;
        lightbox.classList.add("active");
    });
});

// 3. VIDEO clicks (supports local MP4 and YouTube)
document.querySelectorAll(".video-box").forEach(function (box) {
    box.addEventListener("click", function () {
        const videoSrc = box.getAttribute("data-video");
        const title = box.getAttribute("data-title");
        const type = box.getAttribute("data-type");

        const isYouTube =
            type === "youtube" ||
            (videoSrc && (videoSrc.includes("youtube.com") || videoSrc.includes("youtu.be")));

        if (isYouTube) {
            const embedUrl = getYouTubeEmbedUrl(videoSrc);
            lightboxContent.innerHTML = `
                <iframe
                    src="${embedUrl}"
                    title="${title}"
                    frameborder="0"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen>
                </iframe>
            `;
        } else {
            lightboxContent.innerHTML = `
                <video id="lightboxVideo" controls preload="auto" playsinline>
                    <source src="${videoSrc}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            `;

            const modalVideo = document.getElementById("lightboxVideo");
            if (modalVideo) {
                modalVideo.muted = false;
                modalVideo.volume = 1.0;

                modalVideo.play().catch(function () {
                    // If browser blocks unmuted autoplay, user can press Play
                    // Do NOT force mute here, so sound remains enabled.
                });
            }
        }

        lightboxCaption.textContent = title;
        lightbox.classList.add("active");
    });
});

// 4. Close controls
lightboxClose.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
});

// 5. Close and stop media
function closeLightbox() {
    lightbox.classList.remove("active");
    lightboxContent.innerHTML = "";
}