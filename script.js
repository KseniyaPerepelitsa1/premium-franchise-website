// Сайт розроблено студентом Перепелиця Ксенією, група Фемп 5-3, заочна

function openTab(evt, tabName) {
    const tabcontent = document.querySelectorAll('.tabcontent');
    tabcontent.forEach(section => section.style.display = 'none');

    const tablinks = document.querySelectorAll('.tablink');
    tablinks.forEach(link => link.classList.remove('active'));

    document.getElementById(tabName).style.display = 'block';
    evt.currentTarget.classList.add('active');
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.tablink').click();
});

function calculateTotal() {
    const franchiseFee = Number(document.getElementById('franchiseFee').value) || 0;
    const rent = Number(document.getElementById('rent').value) || 0;
    const equipment = Number(document.getElementById('equipment').value) || 0;
    const marketing = Number(document.getElementById('marketing').value) || 0;
    const other = Number(document.getElementById('other').value) || 0;

    const total = franchiseFee + rent + equipment + marketing + other;
    document.getElementById('totalResult').textContent = `Загальна стартова сума: ${total} грн`;
}
