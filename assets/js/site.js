(() => {
  const settings = window.INVITACION || {};
  const pages = [...document.querySelectorAll('.page-panel')];
  const pageOrder = pages.map((page) => page.id);
  let pageIndex = Math.max(0, pageOrder.indexOf(document.querySelector('.page-panel.current')?.id));

  const showPage = (index) => {
    pageIndex = (index + pages.length) % pages.length;
    pages.forEach((page, currentIndex) => {
      page.hidden = currentIndex !== pageIndex;
      page.classList.toggle('current', currentIndex === pageIndex);
      page.setAttribute('aria-hidden', String(currentIndex !== pageIndex));
    });
    document.querySelector('#page-counter').textContent = `PÁGINA ${pageIndex + 1} DE ${pages.length}`;
    document.querySelector('#page-progress').style.width = `${((pageIndex + 1) / pages.length) * 100}%`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-go], [data-next], [data-prev], [data-home]');
    if (!button) return;
    if (button.hasAttribute('data-go')) showPage(pageOrder.indexOf(button.dataset.go));
    else if (button.hasAttribute('data-next')) showPage(pageIndex + 1);
    else if (button.hasAttribute('data-prev')) showPage(pageIndex - 1);
    else showPage(0);
  });
  showPage(pageIndex);

  document.querySelectorAll('[data-setting]').forEach((element) => {
    const value = settings[element.dataset.setting];
    if (value) element.textContent = value;
  });

  document.querySelectorAll('[data-countdown]').forEach((countdown) => {
    const target = new Date(settings.fecha || '').getTime();
    if (!Number.isFinite(target)) return;
    const tick = () => {
      const remaining = target - Date.now();
      if (remaining <= 0) {
        countdown.innerHTML = '<strong class="countdown-label">¡HOY ES LA FIESTA! 🎉</strong>';
        return;
      }
      const values = {
        days: Math.floor(remaining / 86400000),
        hours: Math.floor((remaining / 3600000) % 24),
        minutes: Math.floor((remaining / 60000) % 60),
        seconds: Math.floor((remaining / 1000) % 60),
      };
      Object.entries(values).forEach(([key, value]) => {
        const field = countdown.querySelector(`[data-time="${key}"]`);
        if (field) field.textContent = String(value).padStart(2, '0');
      });
    };
    tick();
    window.setInterval(tick, 1000);
  });

  const toyGrid = document.querySelector('#toy-grid');
  if (toyGrid) {
    toyGrid.innerHTML = (settings.regalos || []).map((toy, index) => `
      <article class="toy-card">
        <div class="toy-art toy-art-${index + 1}"><span class="toy-icon" aria-hidden="true">${toy.icono}</span>${toy.imagen ? `<img class="toy-photo" src="${toy.imagen}" alt="${toy.nombre}">` : ''}<small>IDEA DE REGALO ${index + 1}</small></div>
        <div class="toy-info"><h3>${toy.nombre}</h3><p class="toy-product">${toy.producto}</p><p class="toy-type">${toy.tipo}</p>
          <a class="toy-link" href="${toy.url}" target="_blank" rel="noopener noreferrer">VER PRECIO EN LIVERPOOL ↗</a>
          <button class="like-button" type="button">♡ ME GUSTA ESTE</button>
        </div>
      </article>`).join('');
    toyGrid.querySelectorAll('.toy-photo').forEach((image) => {
      image.addEventListener('load', () => image.closest('.toy-art').classList.add('has-photo'));
      image.addEventListener('error', () => image.remove());
    });
    toyGrid.querySelectorAll('.like-button').forEach((button) => button.addEventListener('click', () => {
      const selected = button.classList.toggle('selected');
      button.textContent = selected ? '♥ ESTE ME GUSTA' : '♡ ME GUSTA ESTE';
    }));
  }

  const rsvp = document.querySelector('#rsvp-form');
  rsvp?.addEventListener('submit', (event) => {
    event.preventDefault();
    const values = new FormData(rsvp);
    const phone = String(settings.whatsapp || '').replace(/\D/g, '');
    const note = document.querySelector('#rsvp-note');
    if (!phone) {
      note.textContent = 'Falta configurar el número de WhatsApp en settings.js.';
      return;
    }
    const message = [
      `Hola, soy ${String(values.get('name') || '').trim()}.`,
      `Confirmo: ${values.get('attendance')}.`,
      `Vamos ${values.get('party_size')} persona(s).`,
      `Mi mensaje para ${settings.cumpleanero}: ${String(values.get('message') || '').trim() || '(sin mensaje)'}`,
    ].join('\n');
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  });

  const qrFrame = document.querySelector('#qr-frame');
  const qrNote = document.querySelector('#qr-note');
  if (qrFrame && settings.urlPublica) {
    const url = `${settings.urlPublica.replace(/\/$/, '')}#fotos`;
    const image = document.createElement('img');
    image.src = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(url)}`;
    image.alt = 'Código QR para abrir la galería de la invitación';
    qrFrame.replaceChildren(image);
    qrNote.textContent = 'Escanea el código para abrir la invitación.';
  }

  const input = document.querySelector('#photo-input');
  input?.addEventListener('change', () => {
    const files = [...input.files];
    document.querySelector('#file-names').textContent = files.length ? files.map((file) => file.name).join(', ') : 'Ninguna foto seleccionada';
    const grid = document.querySelector('#photo-grid');
    grid.replaceChildren();
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const tile = document.createElement('div');
      tile.className = 'photo-tile';
      const image = document.createElement('img');
      image.src = URL.createObjectURL(file);
      image.alt = `Foto elegida: ${file.name}`;
      tile.append(image);
      grid.append(tile);
    });
    document.querySelector('#photo-count').textContent = `${files.length} ${files.length === 1 ? 'foto' : 'fotos'}`;
  });
})();

