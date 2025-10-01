let map = L.map('map').setView([48.8566, 2.3522], 12)

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map)

/* L.marker([48.855053, 2.272801])
  .addTo(map)
  .bindPopup("<b>Bienvenue à l'ICAN ! 🧑🏻‍🎓</b>")
  .openPopup() */

L.circle([48.854, 2.349], {
  color: 'red',
  fillColor: '#f03',
  fillOpacity: 0,
  radius: 500
}).addTo(map)

L.polygon([
  [48.854, 2.349],
  [48.855053, 2.272801],
  [48.8566, 2.3522]
]).addTo(map)

/* function onMapClick (event) {
  alert('Vous avez cliqué sur les coordonnées : ' + event.latlng)
} */

let popup = L.popup()

function onMapClick (e) {
  popup
    .setContent('Vous venez de cliquer sur ' + e.latlng.toString())
    .setLatLng(e.latlng)
    .openOn(map)
}

map.on('click', onMapClick)

let pokeIcon = L.icon({
  iconUrl: './images/pokeMarker.png',
  iconSize: [20, 30],
})

L.marker([48.855053, 2.272801], { icon: pokeIcon })
  .addTo(map)
  .bindPopup("<b>Bienvenue à l'académie Pokémon ! 🧑🏻</b>")
  .openPopup()
