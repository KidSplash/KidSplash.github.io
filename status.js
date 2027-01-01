const now = new Date();
const startOfYear = new Date(now.getFullYear(), 0, 1);
const day = Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 1)) / 86_400_000);
const month = now.getMonth();
const season = Math.floor((month + 1) / 3);

const seasons = ["Arcanine", "Poliwrath", "Forretress", "Celebii"];
const months = ["Raichu", "Golduck", "Dodrio", "Gengar", "Mew", "Typlosion", "Scizor", "Raikou", "Tyranitar", "Mawile", "Wailord", "Walrein"];
const days = ["Bulbasaur", "Ivysaur", "Venusaur", "Charmander", "Charmeleon", "Charizard", "Squirtle", "Wartortle", "Blastoise", "Caterpie", 
              "Metapod", "Butterfree", "Weedle", "Kakuna", "Beedrill", "Pidgey", "Pidgeotto", "Pidgeot", "Rattata", "Raticate",
              "Spearow", "Fearow", "Ekans", "Arbok", "Pikachu", "Raichu", "Sandshrew", "Sandslash", "Nidoran", "Nidorina", "Nidoqueen"];

const statusHtml = `
  <h3>Current Status</h3>
  <ul>
    <li>Reading: Pokemon Adventures, To Kill a Mockingbird</li>
    <li>Watching: Station 11</li>
    <li>Playing: Hollow Knight</li>
    <li>Coding: A 4-Bit Virtual Computer, Procedural Conlang Generator</li>
  </ul>
`;
const naviHtml = `
  <div style="text-align:left;">
    <p>
      <a href="index.html">Home Page</a>
      <br>
      <a href="about.html">About Page</a>
      <br>
      <a href="links.html">Links Page</a>
      <br>
      <a href="favs.html">Favorites Page</a>
      <br>
      <a href="oldstories.html">Old Short Stories</a>
      <br>
      <a href="comp4-0.html">4-Bit Computer</a>
    </p>
  </div>
`;

const dailyPkmn = document.getElementById("dailyPkmn");
if (dailyPkmn) {
  document.getElementById("dailyPkmn").textContent = "The Pokemon of today is " + days[day] + ". In the month of " + months[month] + " and the season of " + seasons[season] + ".";
}

document.getElementById('status').innerHTML = statusHtml;
const fold0 = document.getElementById('navi');
if (fold0) {
  document.getElementById('navi').innerHTML = naviHtml;
}
const fold1 = document.getElementById('navi-fold1');
if (fold1) {
  document.getElementById('navi-fold1').innerHTML = naviHtml.replaceAll(`="`, `="../`);
}
