// about.js

const aboutData = {
    text: "Sitemiz, dünya çapındaki üniversiteleri kolayca karşılaştırabilmeniz için hazırlanmış modern bir prototiptir. Öğrencilerin doğru bilgiye hızlıca ulaşabilmesi, eğitim fırsatlarını karşılaştırabilmesi ve yurt dışı üniversite araştırmalarını daha kolay yapabilmesi amacıyla geliştirilmiştir. Bu alanı dilediğiniz gibi düzenleyerek kendinize göre uyarlayabilirsiniz."
};

// Sayfa yüklendiğinde metni yerleştir
document.addEventListener("DOMContentLoaded", () => {
    const textElement = document.getElementById("about-text");
    if (textElement) {
        textElement.textContent = aboutData.text;
    }
});