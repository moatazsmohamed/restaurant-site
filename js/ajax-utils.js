// AJAX helper - fetches JSON from the data folder (works when served over http).
function loadJSON(path, onSuccess, onError) {
  var xhr = new XMLHttpRequest();
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200 || xhr.status === 0) {
        try { onSuccess(JSON.parse(xhr.responseText)); }
        catch (e) { if (onError) onError(e); }
      } else if (onError) {
        onError(xhr);
      }
    }
  };
  xhr.open('GET', path, true);
  xhr.send();
}
