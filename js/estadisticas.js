
document.addEventListener("DOMContentLoaded", ()=>{
    const productos = JSON.parse(localStorage.getItem("productos")) || [];
    const nombres = productos.map(p=>p.nombre);
    const stocks = productos.map(p=>p.stock);

    const ctx = document.getElementById("graficoStock");
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: nombres,
            datasets: [{
                label: 'Stock',
                data: stocks
            }]
        }
    });
});
