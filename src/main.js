import './style.css';
import "leaflet/dist/leaflet.css";

import L from 'leaflet';

let map = L.map('map').setView([51.505, -0.09], 13);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let button1 = document.getElementById('change');
button1.addEventListener('click', function () {
    button1.innerHTML = 'Change OnClick';
});
