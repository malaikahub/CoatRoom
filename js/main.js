
(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }

  // Shop filters
  var grid = document.getElementById('product-grid');

  if (grid) {
    var chips = document.querySelectorAll('.chip');
    var empty = document.getElementById('empty');

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.dataset.filter;
        var shown = 0;

        chips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('is-active', on);
          c.setAttribute('aria-pressed', on);
        });

        grid.querySelectorAll('.card').forEach(function (card) {
          var show = f === 'all' || card.dataset.tags.split(' ').indexOf(f) > -1;
          card.hidden = !show;
          if (show) shown++;
        });

        if (empty) empty.hidden = shown > 0;
      });
    });
  }

  // Product detail template and dynamic SEO
  var mainImg = document.getElementById('main-img');

  if (mainImg && window.PRODUCTS) {
    var id = new URLSearchParams(location.search).get('id');

    var p = PRODUCTS.find(function (x) {
      return x.id === id;
    }) || PRODUCTS[0];

    var views = [
      'Front view',
      'Back view',
      'Close-up of collar and buttons'
    ];

    var fmt = function (n) {
      return 'Rs. ' + n.toLocaleString('en-US');
    };

    // Product-specific SEO title and description
    var seoTitle = p.name + ' | Buy Winter Coats in Pakistan | Coat Room';

    var seoDescription =
      'Shop ' + p.name + ' for ' + fmt(p.price) +
      ' at Coat Room Pakistan. ' + p.short +
      ' Check its condition and enquire on WhatsApp.';

    // Update browser title
    document.title = seoTitle;

    // Update meta description
    var md = document.querySelector('meta[name="description"]');

    if (md) {
      md.content = seoDescription;
    }

    // Update Open Graph title
    var ogTitle = document.querySelector('meta[property="og:title"]');

    if (ogTitle) {
      ogTitle.content = seoTitle;
    }

    // Update Open Graph description
    var ogDescription = document.querySelector('meta[property="og:description"]');

    if (ogDescription) {
      ogDescription.content = seoDescription;
    }

    // Update Twitter title
    var twitterTitle = document.querySelector('meta[name="twitter:title"]');

    if (twitterTitle) {
      twitterTitle.content = seoTitle;
    }

    // Update Twitter description
    var twitterDescription = document.querySelector('meta[name="twitter:description"]');

    if (twitterDescription) {
      twitterDescription.content = seoDescription;
    }

    // Update product information
    document.getElementById('crumb').textContent = p.name;
    document.getElementById('p-name').textContent = p.name;
    document.getElementById('p-price').textContent = fmt(p.price);
    document.getElementById('p-cond').textContent = p.condition;
    document.getElementById('p-desc').textContent = p.desc;
    document.getElementById('p-color').textContent = p.colorName;

    if (p.material) {
      document.getElementById('p-material').textContent = p.material;
    }

    // Product image gallery with descriptive alt text
    var setImg = function (i) {
      mainImg.src = p.images[i];
      mainImg.alt = p.name + ' winter coat in ' +
        p.colorName.toLowerCase() + ' - ' + views[i];

      document.querySelectorAll('.thumb').forEach(function (t, k) {
        t.classList.toggle('is-active', k === i);
      });
    };

    var thumbs = document.getElementById('thumbs');

    p.images.forEach(function (src, i) {
      var b = document.createElement('button');

      b.className = 'thumb';
      b.type = 'button';
      b.setAttribute('aria-label', 'Show ' + views[i].toLowerCase());

      b.innerHTML =
        '<img src="' + src + '" alt="' + p.name +
        ' - ' + views[i] +
        '" width="78" height="78" loading="lazy">';

      b.addEventListener('click', function () {
        setImg(i);
      });

      thumbs.appendChild(b);
    });

    setImg(0);

    // Product size selection
    var size = 'M';
    var sizesEl = document.getElementById('sizes');

    ['S', 'M', 'L', 'XL'].forEach(function (s) {
      var b = document.createElement('button');

      b.className = 'size' + (s === size ? ' is-active' : '');
      b.type = 'button';
      b.textContent = s;
      b.setAttribute('aria-pressed', s === size);

      b.addEventListener('click', function () {
        size = s;

        sizesEl.querySelectorAll('.size').forEach(function (x) {
          x.classList.toggle('is-active', x === b);
          x.setAttribute('aria-pressed', x === b);
        });

        updateLink();
      });

      sizesEl.appendChild(b);
    });

    // WhatsApp enquiry link
    var link = document.getElementById('enquire');

    function updateLink() {
      var msg =
        'Hello Coat Room, I would like to enquire about the ' +
        p.name + ' (' + fmt(p.price) + '), size ' + size + '.';

      link.href =
        'https://wa.me/' +
        (window.WHATSAPP_NUMBER || '') +
        '?text=' + encodeURIComponent(msg);
    }

    updateLink();

    // Related products
    var rel = document.getElementById('related');

    var others = PRODUCTS.filter(function (x) {
      return x.id !== p.id;
    });

    var same = others.filter(function (x) {
      return x.tags.some(function (t) {
        return p.tags.indexOf(t) > -1;
      });
    });

    var picks = same.concat(
      others.filter(function (x) {
        return same.indexOf(x) < 0;
      })
    ).slice(0, 3);

    picks.forEach(function (r) {
      var a = document.createElement('article');

      a.className = 'card';

      a.innerHTML =
        '<a class="card-img" href="product.html?id=' + r.id + '">' +
        '<img src="' + r.images[0] +
        '" alt="' + r.name + ', a ' +
        r.colorName.toLowerCase() +
        ' winter coat" width="300" height="430" loading="lazy">' +
        '</a>' +

        '<div class="card-body">' +
        '<span class="badge">' + r.condition + '</span>' +
        '<h3 class="card-title">' + r.name + '</h3>' +
        '<p class="price">' + fmt(r.price) + '</p>' +
        '<p class="card-desc">' + r.short + '</p>' +
        '<a class="btn btn-dark btn-sm" href="product.html?id=' +
        r.id + '">View Details</a>' +
        '</div>';

      rel.appendChild(a);
    });
  }

  // Blog: Read More toggles
  document.querySelectorAll('.link-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = document.getElementById(btn.getAttribute('aria-controls'));

      if (!box) return;

      var open = box.hidden;
      box.hidden = !open;

      btn.setAttribute('aria-expanded', open);
      btn.textContent = open ? 'Show Less' : 'Read More';
    });
  });

  // Contact form: opens WhatsApp with the message
  var form = document.getElementById('contact-form');

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var ok = true;

      ['c-name', 'c-email', 'c-msg'].forEach(function (id) {
        var el = document.getElementById(id);

        var bad = !el.value.trim() ||
          (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));

        el.classList.toggle('invalid', bad);

        if (bad) ok = false;
      });

      var note = document.getElementById('form-note');

      if (!ok) {
        note.textContent =
          'Please fill in your name, a valid email and your message.';
        return;
      }

      var msg =
        'Hello Coat Room, I am ' +
        form.name.value.trim() +
        ' (' + form.email.value.trim() + '). ' +
        form.message.value.trim();

      window.open(
        'https://wa.me/' +
        (window.WHATSAPP_NUMBER || '') +
        '?text=' + encodeURIComponent(msg),
        '_blank',
        'noopener'
      );

      note.textContent = 'Opening WhatsApp with your message.';
    });
  }

})();


/* Cursor Click Animation */
document.addEventListener("click", function (event) {
    const ripple = document.createElement("span");

    ripple.className = "cursor-click-effect";
    ripple.style.left = event.clientX + "px";
    ripple.style.top = event.clientY + "px";

    document.body.appendChild(ripple);

    setTimeout(() => {
        ripple.remove();
    }, 600);
});

/* Install as app + offline support (works on https:// or localhost) */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  });
}
