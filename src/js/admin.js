const ctx = document.getElementById('graph-financial');

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sabado', 'Domingo'],
        datasets: [{
            label: '',
            data: [1200, 1900, 1500, 2500],
            borderWidth: 2
        }]
    },
    options: {
        responsive: true
    }
});