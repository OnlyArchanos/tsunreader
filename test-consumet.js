const urls = [
  'https://consumet-api-clone.vercel.app',
  'https://consumet-api.melo.works',
  'https://consumet-api-fofn.onrender.com',
  'https://c-api-5c1s.onrender.com',
  'https://consumet-org-blond.vercel.app',
  'https://api.consumet.app',
  'https://consumet-api-bay.vercel.app'
];

async function testURLs() {
  for (const u of urls) {
    try {
      const res = await fetch(`${u}/meta/anilist-manga/info/44701`);
      if (res.ok) {
        const j = await res.json();
        console.log("WORKS:", u, j.id ? `Valid ID ${j.id}` : JSON.stringify(j).slice(0, 50));
      } else {
        console.log("FAIL HTTP:", u, res.status);
      }
    } catch(e) {
      console.log("DOWN:", u, e.message);
    }
  }
}

testURLs();
