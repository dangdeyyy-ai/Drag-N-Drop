const container = document.querySelector(".container");
let draggedItem = null;

// 1. Ghi nhớ vật đang kéo
container.addEventListener("dragstart", (e) => {
    draggedItem = e.target;
    e.target.classList.add("dragging");
});

container.addEventListener("dragend", (e) =>
    e.target.classList.remove("dragging"),
);

// 2. Khi lướt qua ô khác: Bật class để CSS ẩn vật thể cũ đi
container.addEventListener("dragover", (e) => {
    e.preventDefault();
    const box = e.target.closest(".box");
    if (box) box.classList.add("drag-over");
});

// 3. Khi rời khỏi ô đó: Tắt class để vật thể cũ hiện lại
container.addEventListener("dragleave", (e) => {
    const box = e.target.closest(".box");
    if (box) box.classList.remove("drag-over");
});

// 4. Khi thả tay: Thực hiện hoán đổi vị trí
container.addEventListener("drop", (e) => {
    const targetBox = e.target.closest(".box");
    const sourceBox = draggedItem.parentElement;

    if (targetBox) {
        targetBox.classList.remove("drag-over");
        const existingItem = targetBox.querySelector(".content");

        // Nếu ô đích có vật, đưa vật đó về lại ô xuất phát
        if (existingItem && targetBox !== sourceBox) {
            sourceBox.appendChild(existingItem);
        }
        // Đặt vật đang cầm vào ô mới
        targetBox.appendChild(draggedItem);
    }
});
