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


document.getElementById('status').innerHTML = statusHtml;
const fold0 = document.getElementById('navi');
if (fold0) {
  document.getElementById('navi').innerHTML = naviHtml;
}
const fold1 = document.getElementById('navi-fold1');
if (fold1) {
  document.getElementById('navi-fold1').innerHTML = naviHtml.replaceAll(`="`, `="../`);
}
