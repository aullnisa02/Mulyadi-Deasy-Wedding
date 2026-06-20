function openInvitation() {
    document.body.classList.remove("no-scroll");
    playMusic();
    document.getElementById("mempelai").scrollIntoView({ behavior: "smooth" });
}

const targetDate = new Date(2026, 5, 26, 9, 0, 0).getTime();

const countdownInterval = setInterval(function() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    if (distance < 0) {
        clearInterval(countdownInterval);
        document.querySelector(".countdown-container").innerHTML = "<h3>Acara Telah Berlangsung</h3>";
    }
}, 1000);

const music = document.getElementById("bg-music");

function playMusic() {
    music.play().catch(error => console.log("Autoplay dicegah browser. Menunggu interaksi."));
}

function toggleMusic() {
    if (music.paused) {
        music.play();
        document.getElementById("audio-control").innerText = "🎵";
    } else {
        music.pause();
        document.getElementById("audio-control").innerText = "🔇";
    }
}

function copyToClipboard(elementId, buttonElement) {
    const textToCopy = document.getElementById(elementId).innerText;
    
    navigator.clipboard.writeText(textToCopy).then(function() {
        const originalText = buttonElement.innerHTML;
        buttonElement.innerHTML = '<i class="fas fa-check"></i> Berhasil Disalin!';
        buttonElement.style.backgroundColor = '#137333';
        
        setTimeout(function() {
            buttonElement.innerHTML = originalText;
            buttonElement.style.backgroundColor = '';
        }, 2000);
    }).catch(function(err) {
        alert('Gagal menyalin teks, silakan salin secara manual.');
    });
}

document.addEventListener("DOMContentLoaded", function() {
    const yearSpan = document.getElementById("currentYearFooter");
    if (yearSpan) {
        yearSpan.innerText = new Date().getFullYear();
    }
    
    displayWishes();
});

function displayWishes() {
    const wishDisplay = document.getElementById("wishes-display");
    let wishes = JSON.parse(localStorage.getItem("wedding_wishes_combined"));
    
    if (!wishes) {
        wishes = [
            {
                name: "",
                status: "",
                text: ""
            }
        ];
        localStorage.setItem("wedding_wishes_combined", JSON.stringify(wishes));
    }

    wishDisplay.innerHTML = "";

    wishes.forEach(function(wish, index) {
        const wishItem = document.createElement("div");
        wishItem.classList.add("wish-item");
        
        const badgeClass = wish.status === "Hadir" ? "badge-hadir" : "badge-tidak";

        wishItem.innerHTML = `
            <strong>${wish.name}</strong><span class="badge ${badgeClass}">${wish.status}</span>
            <p>${wish.text}</p>
            <button class="btn-delete-item" onclick="deleteSingleWish(${index})" title="Hapus data ini">×</button>
        `;
        wishDisplay.appendChild(wishItem);
    });
}

function submitCombinedForm(event) {
    event.preventDefault();
    
    const nameInput = document.getElementById("form-name").value;
    const statusInput = document.getElementById("form-status").value;
    const textInput = document.getElementById("form-text").value;

    let wishes = JSON.parse(localStorage.getItem("wedding_wishes_combined")) || [];

    wishes.unshift({
        name: nameInput,
        status: statusInput,
        text: textInput
    });

    localStorage.setItem("wedding_wishes_combined", JSON.stringify(wishes));
    displayWishes();
    
    document.getElementById("combined-form").reset();
    alert("Konfirmasi RSVP dan ucapan Anda berhasil tersimpan!");
}

function deleteSingleWish(index) {
    if (confirm("Apakah Anda yakin ingin menghapus data ucapan & RSVP ini?")) {
        let wishes = JSON.parse(localStorage.getItem("wedding_wishes_combined")) || [];
        wishes.splice(index, 1);
        localStorage.setItem("wedding_wishes_combined", JSON.stringify(wishes));
        displayWishes();
    }
}