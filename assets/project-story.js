/* NetRace detail layout for projects without an editorial story template. */
(function () {
  'use strict';

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  var sentenceSegmenters = new Map();
  function checklist(copy) {
    var list = element('ul', 'project-checklist');
    list.setAttribute('role', 'list');
    var locale = I18N.lang === 'en' ? 'en' : 'vi';
    if (!sentenceSegmenters.has(locale) && typeof Intl.Segmenter === 'function') {
      sentenceSegmenters.set(locale, new Intl.Segmenter(locale, { granularity: 'sentence' }));
    }
    var segmenter = sentenceSegmenters.get(locale);
    [].concat(copy).filter(Boolean).forEach(function (text) {
      var points = text.trim().split(/\s*\n+\s*/).filter(Boolean);
      if (points.length === 1) {
        points = segmenter
          ? Array.from(segmenter.segment(points[0]), function (part) { return part.segment; })
          : points[0].replace(/([.!?])\s+(?=\p{Lu})/gu, '$1\n').split('\n');
      }
      points.forEach(function (point) { list.appendChild(element('li', '', point.trim())); });
    });
    return list;
  }

  function addAudience(story, copy) {
    if (!copy) return;
    var label = I18N.lang === 'en' ? 'Product audience' : 'Đối tượng sản phẩm';
    var navItem = element('li');
    var button = element('button', '', label);
    button.type = 'button';
    button.dataset.storyJump = 'audience';
    navItem.appendChild(button);
    story.querySelector('.nr-story-tabs [data-story-jump="overview"]').closest('li').after(navItem);

    var section = element('section', 'nr-landing-section');
    section.dataset.storySection = 'audience';
    section.tabIndex = -1;
    var list = checklist(copy);
    list.className = 'project-audience-grid';
    var layout = story.querySelector('.nr-landing') || story;
    var icons = (layout.dataset.audienceIcons || '').split(' ');
    var svgNamespace = 'http://www.w3.org/2000/svg';
    Array.from(list.children).forEach(function (item, index) {
      var icon = document.createElementNS(svgNamespace, 'svg');
      var use = document.createElementNS(svgNamespace, 'use');
      icon.classList.add('ico', 'project-audience-icon');
      icon.setAttribute('aria-hidden', 'true');
      use.setAttribute('href', '#i-' + (icons[index] || 'users'));
      icon.appendChild(use);

      var text = item.textContent;
      var split = text.indexOf(': ');
      item.replaceChildren(icon);
      var body = element('div');
      if (split > 0) body.appendChild(element('h4', '', text.slice(0, split)));
      body.appendChild(element('p', '', split > 0 ? text.slice(split + 2) : text));
      item.appendChild(body);
    });
    section.append(element('h3', '', label), list);
    story.querySelector('[data-story-section="overview"]').after(section);
  }

  function external(href, label, className) {
    var link = element('a', className, label);
    link.href = href; link.target = '_blank'; link.rel = 'noopener';
    return link;
  }

  function linkLabel(url, type) {
    var link = new URL(url);
    var en = I18N.lang === 'en';
    if (/(^|\.)behance\.net$/.test(link.hostname)) return en ? 'View on Behance' : 'Xem trên Behance';
    if (type === 'prototype' || (/(^|\.)figma\.com$/.test(link.hostname) && link.pathname.startsWith('/proto/'))) {
      return en ? 'Open prototype' : 'Mở Prototype';
    }
    return en ? 'Open website' : 'Mở Website';
  }

  function imagePreview(source, note) {
    var link = element('a', 'nr-landing-frame');
    var img = element('img');
    link.href = source.url;
    link.dataset.storyPreview = note;
    img.alt = source.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    if (source.width && source.height) {
      img.width = source.width;
      img.height = source.height;
    }
    img.src = source.url;
    link.appendChild(img);
    return link;
  }

  function readImage(img, name) {
    return img && {
      url: img.getAttribute('src'), alt: img.alt || name,
      width: Number(img.getAttribute('width')), height: Number(img.getAttribute('height'))
    };
  }

  function featuresOf(card, detail, images) {
    var tabs = card.querySelectorAll('.feat-item');
    if (tabs.length) return Array.from(tabs, function (tab, i) {
      var title = tab.querySelector('.fi-title').textContent.trim();
      return {
        title: title,
        text: document.getElementById(tab.getAttribute('aria-controls')).textContent.trim(),
        note: 'feature-' + i,
        image: readImage(document.getElementById(tab.dataset.previewId), title)
      };
    });

    return (detail.f || []).map(function (text, i) {
      var split = text.indexOf(': ');
      var imageIndex = detail.fi && detail.fi[i];
      var title = split > 0 ? text.slice(0, split) : '';
      return {
        title: title,
        text: split > 0 ? text.slice(split + 2) : text,
        note: 'image-' + (imageIndex + 1),
        image: images[imageIndex] && Object.assign({}, images[imageIndex], { alt: title })
      };
    });
  }

  function build(card, detail, resolveImage) {
    detail = detail || {};
    var en = I18N.lang === 'en';
    function t(vi, english) { return en ? english : vi; }

    var title = card.querySelector('.pc-name, .work-title').textContent.trim();
    var summary = card.querySelector('.pc-lead, .work-sub').textContent.trim();
    var work = card.querySelector('a.work-link');
    var featured = !work;
    var ratios = work ? (work.dataset.imageRatios || '').split('|') : [];
    var media = work ? (work.dataset.images || '').split(',').filter(Boolean).map(function (file, i) {
      var size = (ratios[i] || '').split('/');
      return { url: resolveImage(file), alt: title, width: Number(size[0]), height: Number(size[1]) };
    }) : [];
    var features = featuresOf(card, detail, media);
    var locked = card.classList.contains('is-locked');
    var hasGallery = featured ? features.some(function (item) { return item.image; }) : media.length > 0;
    var cover = media[0] && /\/assets\/(?:optimized\/)?products\//.test(media[0].url) ? media[0] :
      readImage(card.querySelector('.work-media img'), title);
    if (!locked && card.dataset.detailCover) cover = { url: card.dataset.detailCover, alt: title, width: 2500, height: 1589 };
    var demoLink = card.querySelector('.pc-live');
    var demo = demoLink ? demoLink.href : (work ? work.dataset.demo : card.dataset.demo);
    var results = detail.s || [];
    var visibleStat = card.querySelector('.fi-stat, .work-stat');
    var statParts = visibleStat && /^([\d.,]+\+?)\s+(.+)$/.exec(visibleStat.textContent.trim());
    if (!results.length && statParts) {
      results = [[statParts[1], /^users?$/i.test(statParts[2]) ? t('Người dùng', 'Users') : statParts[2]]];
    }
    var highlights = results.concat(detail.highlights || []).slice(0, 3);
    if (highlights.length < 3 && media.length) {
      highlights.push([String(media.length), t('Ảnh giao diện trong hồ sơ', 'Screenshots in this portfolio')]);
    }
    var cases = detail.cases || [];

    var story = element('div', 'nr-landing');
    if (card.dataset.audienceIcons) story.dataset.audienceIcons = card.dataset.audienceIcons;
    var nav = element('nav', 'nr-story-tabs');
    nav.setAttribute('aria-label', t('Mục lục dự án', 'Project contents'));
    var index = element('ul', 'nr-landing-index');
    nav.appendChild(index);
    story.appendChild(nav);
    var notes = element('div');
    notes.hidden = true;

    function tab(key, label) {
      var button = element('button', '', label);
      button.type = 'button';
      button.dataset.storyJump = key;
      if (key === 'overview') button.setAttribute('aria-current', 'location');
      var item = element('li');
      item.appendChild(button);
      index.appendChild(item);
    }

    function section(key, label) {
      var content = element('section', 'nr-landing-section');
      content.dataset.storySection = key;
      content.tabIndex = -1;
      content.appendChild(element('h3', '', label));
      story.appendChild(content);
      tab(key, label);
      return content;
    }

    function note(key, texts) {
      var body = element('div');
      body.dataset.previewNote = key;
      body.appendChild(checklist(texts));
      notes.appendChild(body);
    }

    tab('overview', t('Tổng quan', 'Overview'));
    var hero = element('header', 'nr-landing-hero');
    hero.dataset.storySection = 'overview';
    hero.tabIndex = -1;
    var intro = element('div');
    var tags = Array.from(card.querySelectorAll('.work-tags .badge, .pc-meta .badge')).slice(0, 3);
    if (tags.length) intro.appendChild(element('p', 'nr-landing-role', tags.map(function (tag) {
      return tag.textContent.trim();
    }).join(' · ')));
    intro.appendChild(element('h3', '', title));
    intro.appendChild(checklist(detail.d || summary));
    if (locked) intro.appendChild(element('p', 'nr-landing-caption', t('Đang cập nhật ảnh', 'Screens are being updated')));
    if (demo && /^https:\/\//.test(demo)) {
      var actions = element('div', 'btn-row');
      actions.appendChild(external(demo, linkLabel(demo, (work || card).dataset.demoType), 'btn btn-primary'));
      intro.appendChild(actions);
    }
    hero.appendChild(intro);
    if (cover && !locked) {
      var figure = element('figure', 'nr-landing-cover');
      var preview = imagePreview(cover, 'overview');
      preview.firstElementChild.addEventListener('error', function () {
        // Keep the published project readable if a remote cover cannot load.
        figure.remove();
        hero.classList.add('project-story-text-only');
      }, { once: true });
      figure.appendChild(preview);
      hero.appendChild(figure);
      note('overview', [detail.d || summary, detail.a, detail.problem]);
    } else {
      hero.classList.add('project-story-text-only');
    }
    if (highlights.length) {
      var metrics = element('ul', 'nr-landing-metrics');
      metrics.setAttribute('role', 'list');
      highlights.forEach(function (metric) {
        var item = element('li');
        item.append(element('b', '', metric[0]), element('span', '', metric[1]));
        metrics.appendChild(item);
      });
      hero.appendChild(metrics);
    }
    story.appendChild(hero);

    if (detail.r || detail.problem) {
      var context = section('context', t('Bối cảnh và vai trò', 'Context and role'));
      var contextGrid = element('div', 'nr-landing-grid project-story-grid');
      [
        [t('Vai trò của tôi', 'My role'), detail.r],
        [t('Bài toán', 'Problem'), detail.problem]
      ].forEach(function (row) {
        if (!row[1]) return;
        var panel = element('article', 'nr-landing-panel');
        panel.appendChild(element('h4', '', row[0]));
        panel.appendChild(checklist(row[1]));
        contextGrid.appendChild(panel);
      });
      context.appendChild(contextGrid);
    }

    var evidence = card.querySelector('template[data-project-evidence]');
    if (evidence) {
      var photos = section('event-photos', t('Hình ảnh thực tế', 'Conference photos'));
      photos.classList.add('kol-event-photos');
      var gallery = evidence.content.cloneNode(true);
      I18N.translate(gallery);
      gallery.querySelectorAll('[data-story-preview]').forEach(function (link) {
        note(link.dataset.storyPreview, [link.closest('figure').querySelector('figcaption').textContent.trim()]);
      });
      photos.appendChild(gallery);
    }

    if (features.length) {
      var product = section('journey', t('Tính năng', 'Features'));
      var featureGrid = element('div', 'nr-landing-grid project-story-grid');
      features.forEach(function (feature) {
        var card = element('article', feature.image ? 'nr-landing-card' : 'nr-landing-panel');
        var body = feature.image ? element('div') : card;
        if (feature.title) body.appendChild(element('h4', '', feature.title));
        if (feature.text) body.appendChild(checklist(feature.text));
        if (feature.image) {
          var preview = imagePreview(feature.image, feature.note);
          preview.firstElementChild.addEventListener('error', function () {
            preview.remove();
          }, { once: true });
          card.appendChild(preview);
          card.appendChild(body);
          note(feature.note, [feature.text]);
        }
        featureGrid.appendChild(card);
      });
      product.appendChild(featureGrid);
      if (featured && detail.f && detail.f.length) {
        var profile = checklist(detail.f);
        profile.classList.add('project-story-profile');
        product.appendChild(profile);
      }
    }

    if (detail.motion && detail.motion.items && detail.motion.items.length) {
      var motion = section('voice-motion', detail.motion.title);
      motion.classList.add('project-voice-motion');
      if (detail.motion.text) motion.appendChild(checklist(detail.motion.text));
      var strip = element('ul', 'vm-strip');
      strip.setAttribute('role', 'list');
      strip.tabIndex = 0;
      strip.setAttribute('aria-label', detail.motion.title);
      detail.motion.items.forEach(function (entry) {
        var item = element('li', 'vm-item');
        var shot = element('figure', 'vm-shot');
        var img = element('img');
        img.src = entry.image; img.alt = entry.name; img.loading = 'lazy'; img.decoding = 'async';
        img.width = 640; img.height = 1077;
        shot.appendChild(img);
        item.appendChild(shot);
        item.appendChild(element('h4', '', entry.name));
        item.appendChild(element('p', '', entry.text));
        strip.appendChild(item);
      });
      motion.appendChild(strip);
      if (detail.motion.url) motion.appendChild(external(detail.motion.url, detail.motion.cta, 'btn btn-secondary'));
    }

    if (detail.roadmap && detail.roadmap.length) {
      var roadmap = section('roadmap', t('Lộ trình', 'Roadmap'));
      var rail = element('ol', 'nr-roadmap-rail project-story-roadmap');
      detail.roadmap.forEach(function (milestone) {
        var step = element('li');
        step.appendChild(element('b', '', milestone[0]));
        step.appendChild(checklist(milestone[1]));
        rail.appendChild(step);
      });
      var roadmapPanel = element('div', 'nr-landing-panel');
      roadmapPanel.appendChild(rail);
      roadmap.appendChild(roadmapPanel);
    }

    if (results.length) {
      var outcome = section('results', t('Kết quả', 'Results'));
      var list = element('dl', 'nr-result-visual');
      results.forEach(function (metric) {
        var card = element('div');
        card.appendChild(element('dt', '', metric[1]));
        card.appendChild(element('dd', 'nr-result-figure', metric[0]));
        list.appendChild(card);
      });
      outcome.appendChild(list);
    }

    if (cases.length) {
      var practice = section('examples', t('Ứng dụng thực tế', 'In practice'));
      var caseGrid = element('div', 'nr-landing-grid project-story-grid');
      cases.forEach(function (entry) {
        var card = element('article', 'nr-landing-panel');
        card.appendChild(element('h4', '', entry.name));
        card.appendChild(checklist(entry.text));
        if (/^https:\/\//.test(entry.url || '')) {
          card.appendChild(external(entry.url, t('Xem dự án', 'View project'), 'nr-visual-preview'));
        }
        caseGrid.appendChild(card);
      });
      practice.appendChild(caseGrid);
    }

    if (hasGallery) {
      var screens = element('h3', 'nr-landing-gallery-title', t('Thư viện màn hình', 'Product screens'));
      screens.dataset.storySection = 'screens';
      screens.tabIndex = -1;
      story.appendChild(screens);
      tab('screens', t('Thư viện màn hình', 'Product screens'));
    }
    story.appendChild(notes);
    return story;
  }

  window.QKProjectStory = { build: build, checklist: checklist, addAudience: addAudience };
})();
