// Spicy Lyrics provider for Morney (.sflx) via Cloudflare Worker
// Возвращает LINE_SYNCED для максимальной совместимости

var CONFIG = {
  proxyBase: "https://spicy-proxy.zxcmonpip.workers.dev",
  deezerBase: "https://api.deezer.com",
  providerName: "Spicy by @m9xvii"
};

function getJSON(url, headers) {
  try {
    var resp = http.get(url, headers || {});
    if (!resp) return null;
    if (resp.statusCode && resp.statusCode !== 200) return null;
    if (resp.status && resp.status !== 200) return null;
    if (resp.ok === false) return null;
    return JSON.parse(resp.body);
  } catch (e) {
    return null;
  }
}

function findIsrc(trackName, artistName) {
  var q = String(trackName || "").trim();
  if (artistName) q += " " + String(artistName).trim();
  if (!q) return null;

  var searchUrl = CONFIG.deezerBase + "/search?q=" + encodeURIComponent(q) + "&limit=1";
  var data = getJSON(searchUrl, { "User-Agent": "Mozilla/5.0" });
  
  if (data && data.data && data.data.length > 0) {
    var track = data.data[0];
    if (track && track.isrc) return String(track.isrc);
  }
  return null;
}

function fetchTrack(trackId) {
  var id = String(trackId || "").trim();
  if (!id) return null;
  
  var url = CONFIG.proxyBase + "/v1/lyrics/" + encodeURIComponent(id);
  
  // Проверяем ключ юзера (если он его ввел)
  var userKey = "";
  try { userKey = (storage.get("spicy_key") || "").trim(); } catch (e) {}
  if (userKey) url += "?key=" + encodeURIComponent(userKey);
  
  return getJSON(url, { "User-Agent": "Mozilla/5.0" });
}

function buildResult(raw) {
  if (!raw || !raw.Body) return null;
  var body = raw.Body;

  if (body.Instrumental === true) {
    return { lines: [], syncType: "UNSYNCED", instrumental: true, plainLyrics: "", provider: CONFIG.providerName };
  }

  if (!body.Content || !Array.isArray(body.Content)) return null;

  var finalLines = [];
  
  for (var i = 0; i < body.Content.length; i++) {
    var line = body.Content[i];
    if (!line.Lead || !line.Lead.Syllables) continue;
    
    var syllables = line.Lead.Syllables;
    var lineText = "";
    var startMs = 0;
    var endMs = 0;

    for (var j = 0; j < syllables.length; j++) {
      var syl = syllables[j];
      if (!syl.Text) continue;
      
      if (j === 0) startMs = Math.round((syl.StartTime || 0) * 1000);
      endMs = Math.round((syl.EndTime || 0) * 1000);
      
      if (lineText.length > 0 && !syl.IsPartOfWord) {
        lineText += " ";
      }
      lineText += syl.Text;
    }

    if (lineText.trim().length > 0) {
      finalLines.push({
        startTimeMs: startMs,
        endTimeMs: endMs,
        words: lineText.trim()
      });
    }
  }

  if (finalLines.length > 0) {
    return { 
      lines: finalLines, 
      syncType: "LINE_SYNCED", 
      instrumental: false, 
      plainLyrics: "", 
      provider: CONFIG.providerName 
    };
  }

  return null;
}

function fetchLyrics(trackName, artistName, albumName, durationSec) {
  var isrc = findIsrc(trackName, artistName);
  if (!isrc) return null;
  var raw = fetchTrack(isrc);
  return buildResult(raw);
}

registerExtension({
  initialize: function (config) { return true; },
  cleanup: function () { },
  fetchLyrics: fetchLyrics
});