// Resume Download
function downloadResume() {
    window.open("resume.pdf", "_blank");
}

// Scroll Animation
const sections = document.querySelectorAll(".fade-in");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const position = section.getBoundingClientRect().top;
        if (position < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
});
const text = "Aspiring Web Developer | Creating clean & modern designs";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.querySelector(".typing").textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 60);
    }
}

window.onload = typeEffect;
const text = "Aspiring Web Developer | Creating clean & modern designs";
let index = 0;

function typeEffect() {
    if(index < text.length){
        document.querySelector(".typing").textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 60);
    }
}
window.onload = typeEffect;

function downloadResume() {
    window.open("resume.pdf","_blank");
}
<script>
  function downloadResume() {
    const link = document.createElement("a");
    link.href = "resume.pdf";   // resume file name
    link.download = "Palak_Sibbal_Resume.pdf"; // downloaded file name
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
</script>
