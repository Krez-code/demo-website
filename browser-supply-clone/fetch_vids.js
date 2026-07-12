const url = 'https://browser.supply/';
fetch(url)
  .then(r => r.text())
  .then(html => {
    const vidMatches = html.match(/https:\/\/[a-zA-Z0-9\.\/-]+\.mp4/g) || [];
    console.log("VIDEOS:");
    console.log(Array.from(new Set(vidMatches)).join('\n'));
  });
