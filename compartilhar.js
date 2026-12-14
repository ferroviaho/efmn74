(function () {
  'use strict';
  var place = document.getElementById('efmn-compartilhar');
  if (!place || place.dataset.ready) return;
  place.dataset.ready = '1';
  place.className = 'efmn-share';
  var url = new URL(location.href);
  url.hash = '';
  var address = url.href;
  var title = document.title;
  var enc = encodeURIComponent;
  var icons = {
    facebook: '<svg class="efmn-share-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#1877f2"/><path fill="white" d="M14 24V14h3l.5-4H14V8c0-1 .4-2 2-2h2V2h-3c-3 0-5 2-5 6v2H7v4h3v10z"/></svg>',
    instagram: '<svg class="efmn-share-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="#c13584" stroke-width="2.5"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="#c13584" stroke-width="2.5"/><circle cx="18" cy="6" r="1.5" fill="#c13584"/></svg>',
    x: '<svg class="efmn-share-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h5l13 18h-5L3 3zm17 0L4 21" fill="none" stroke="#111" stroke-width="2.5"/></svg>',
    whatsapp: '<svg class="efmn-share-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#128c4a" d="M12 1a11 11 0 0 0-9.5 16.5L1 23l5.6-1.5A11 11 0 1 0 12 1z"/><path d="M7 6c-.8 0-1.4 1-1 3.1 1 4.2 5 8 9 9 2 .5 3.4-.4 3.5-2l-4-2-1.5 1.5C10.8 14.5 9.6 13 8.5 11L10 9.5 8 6z" fill="white"/></svg>',
    link: '<svg class="efmn-share-icon" viewBox="0 0 24 24" fill="none" stroke="#0056b3" stroke-width="2.5" aria-hidden="true"><path d="M10 8l3-3a4 4 0 0 1 6 6l-3 3M14 16l-3 3a4 4 0 0 1-6-6l3-3M8 16l8-8"/></svg>'
  };
  place.innerHTML = '<h3>Compartilhe esta página</h3><div class="efmn-share-links"></div><p class="efmn-share-message" role="status" aria-live="polite"></p>';
  var links = place.querySelector('.efmn-share-links');
  var message = place.querySelector('.efmn-share-message');
  function add(name, icon, href, handler) {
    var el = document.createElement(href ? 'a' : 'button');
    if (href) { el.href = href; el.target = '_blank'; el.rel = 'noopener noreferrer'; }
    else { el.type = 'button'; el.addEventListener('click', handler); }
    el.innerHTML = icons[icon] + '<span>' + name + '</span>';
    links.appendChild(el);
  }
  var messageTimer;
  function showMessage(text, duration) {
    clearTimeout(messageTimer);
    message.textContent = text;
    if (duration) {
      messageTimer = setTimeout(function () { message.textContent = ''; }, duration);
    }
  }
  function copy(done) {
    function fallback() {
      var field = document.createElement('textarea');
      field.value = address;
      field.style.position = 'fixed';
      field.style.opacity = '0';
      document.body.appendChild(field);
      field.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(field);
      if (ok) done();
      else window.prompt('Copie o endereço desta página:', address);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(address).then(done, fallback);
    } else { fallback(); }
  }
  add('Facebook','facebook','https://www.facebook.com/sharer/sharer.php?u='+enc(address));
  add('Instagram','instagram',null,function () {
    copy(function () {
      showMessage('Link copiado. Cole-o em uma mensagem do Instagram ou no adesivo de link dos Stories.', 12000);
    });
    window.open('https://www.instagram.com/', '_blank', 'noopener,noreferrer');
  });
  add('X','x','https://twitter.com/intent/tweet?url='+enc(address)+'&text='+enc(title));
  add('WhatsApp','whatsapp','https://wa.me/?text='+enc(title+' '+address));
  add('Copiar link','link',null,function(){copy(function(){showMessage('Link copiado!', 3000);});});
}());
