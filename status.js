const statusHtml = `
  <h3>Current Status</h3>
  <ul>
    <li>Reading: The Martian/Pokemon Adventures/A Monster Calls</li>
    <li>Watching: Station 11</li>
    <li>Playing: The Last of Us Part 1, Hollow Knight</li>
    <li>Coding: A 4-Bit Virtual Computer</li>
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
    </p>
  </div>
`;

document.getElementById('status').innerHTML = statusHtml;
const fold0 = document.getElementById('navi');
if (fold0) {
  document.getElementById('navi').innerHTML = naviHtml;
}
const fold1 = document.getElementById('navi-fold1');
if (fold1) {
  document.getElementById('navi-fold1').innerHTML = naviHtml.replaceAll(`="`, `="../`);
}
