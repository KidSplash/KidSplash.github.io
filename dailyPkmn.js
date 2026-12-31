const now = new Date();
const day = Math.floor(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1).getTime() / (1000 * 60 * 60 * 24));
const month = now.getMonth();
const season = Math.floor((month + 1) / 3);

const seasons = ["Arcanine", "Poliwrath", "Forretress", "Celebii", "Mew"];
const months = ["Raichu", "Golduck", "Dodrio", "Gengar", "Mew", "Typlosion", "Scizor", "Raikou", "Tyranitar", "Mawile", "Wailord", "Walrein"];
const days = ["Bulbasaur", "Ivysaur", "Venusaur", "Charmander", "Charmeleon", "Charizard", "Squirtle", "Wartortle", "Blastoise", "Caterpie", 
              "Metapod", "Butterfree", "Weedle", "Kakuna", "Beedrill", "Pidgey", "Pidgeotto", "Pidgeot", "Rattata", "Raticate",
              "Spearow", "Fearow", "Ekans", "Arbok", "Pikachu", "Raichu", "Sandshrew", "Sandslash", "Nidoran", "Nidorina", "Nidoqueen"];

document.getElementById("dailyPkmm".textContent = "The Pokemon of today is " + days[day] + ". In the month of " + months[month] + "and the season of " + seasons[season];
