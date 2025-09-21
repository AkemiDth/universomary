

function viajar(destino) {
        const warp = document.getElementById("warp-screen");
        warp.classList.add("active");
        setTimeout(() => {
        window.location.href = destino;
        }, 2600); // 2s de animación


    }

