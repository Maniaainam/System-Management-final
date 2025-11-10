// پیاده‌سازی نمودار راداری با Chart.js
// مطمئن شوید که لینک CDN کتابخانه Chart.js را در HTML اضافه کرده‌اید.

document.addEventListener('DOMContentLoaded', function() {
    const ctx = document.getElementById('myChart');

    if (ctx) {
        const data = {
            labels: ['Figma', 'Sketch', 'PS', 'CorelDRAW', 'InDesign', 'Webflow', 'Affinity', 'XD', 'Figma'], // برچسب‌های شبیه‌سازی شده از تصویر
            datasets: [
                {
                    label: '2020',
                    data: [65, 59, 90, 81, 56, 55, 40, 70, 45], // داده‌های شبیه‌سازی شده
                    fill: true,
                    backgroundColor: 'rgba(255, 99, 132, 0.2)', // رنگ صورتی-قرمز
                    borderColor: 'rgb(255, 99, 132)',
                    pointBackgroundColor: 'rgb(255, 99, 132)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgb(255, 99, 132)'
                },
                {
                    label: '2021',
                    data: [28, 48, 40, 19, 96, 27, 100, 60, 50], // داده‌های شبیه‌سازی شده
                    fill: true,
                    backgroundColor: 'rgba(54, 162, 235, 0.2)', // رنگ آبی
                    borderColor: 'rgb(54, 162, 235)',
                    pointBackgroundColor: 'rgb(54, 162, 235)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgb(54, 162, 235)'
                },
                {
                    label: '2022',
                    data: [10, 20, 30, 40, 50, 60, 70, 80, 90], // داده‌های شبیه‌سازی شده
                    fill: true,
                    backgroundColor: 'rgba(75, 192, 192, 0.2)', // رنگ فیروزه‌ای
                    borderColor: 'rgb(75, 192, 192)',
                    pointBackgroundColor: 'rgb(75, 192, 192)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'rgb(75, 192, 192)'
                }
            ]
        };

        const config = {
            type: 'radar', // نوع نمودار راداری
            data: data,
            options: {
                responsive: true,
                elements: {
                    line: {
                        borderWidth: 2
                    }
                },
                scales: {
                    r: {
                        angleLines: {
                            display: true
                        },
                        suggestedMin: 0,
                        suggestedMax: 100,
                        ticks: {
                            // سفارشی‌سازی تیک‌ها برای نمایش اعداد مشابه تصویر
                            stepSize: 20
                        }
                    }
                },
                plugins: {
                    legend: {
                        position: 'bottom', // قرارگیری Legend در پایین
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                label += Math.round(context.parsed.r);
                                return label;
                            }
                        }
                    }
                }
            },
        };

        new Chart(ctx, config);
    }
});

// در اینجا کدهای جاوااسکریپت دیگری برای تعاملات احتمالی
// مانند باز و بسته کردن نوار کناری (در صورت نیاز به حالت واکنش‌گرا) اضافه می‌شود.