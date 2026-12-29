(function () {
  'use strict';

  const DATABASE_URL = 'assets/js/vehicle-database.js?v=2026-10-20';
  const SELECT_IDS = ['brand-select', 'model-select', 'generation-select', 'engine-select'];
  const PLACEHOLDERS = ['Selectează marca', 'Selectează modelul', 'Selectează generația', 'Selectează motorizarea'];
  const STEP_TITLES = ['Alege marca', 'Alege modelul', 'Alege generația', 'Alege motorizarea'];
  const DONE_TITLE = 'Estimarea pentru mașina ta';
  const POPULAR_BRANDS = ['BMW', 'Audi', 'Volkswagen', 'Skoda', 'Seat', 'Mercedes-Benz', 'Ford'];
  const LONG_LIST = 12;
  const WIDE_FROM_STEP = 2;

  function unique(values) {
    return Array.from(new Set(values));
  }

  function byText(a, b) {
    return a.localeCompare(b);
  }

  function startYear(generation) {
    const match = generation.match(/\((\d{4})/);
    return match ? parseInt(match[1], 10) : 0;
  }

  function fillSelect(select, placeholder, values) {
    select.innerHTML = '';
    select.appendChild(new Option(placeholder, ''));
    values.forEach(function (value) {
      select.appendChild(new Option(value, value));
    });
    select.disabled = values.length === 0;
  }

  function setText(id, text) {
    document.getElementById(id).textContent = text;
  }

  function initCarry() {
    const strip = document.querySelector('.action-bar__car');
    const links = [
      strip && strip.parentElement.querySelector('a[href*="wa.me"]'),
      document.getElementById('contact-wa')
    ].filter(Boolean);
    const defaults = links.map(function (link) { return link.href; });

    return function (vehicle, url) {
      links.forEach(function (link, i) { link.href = vehicle ? url : defaults[i]; });
      document.documentElement.classList.toggle('has-car', Boolean(vehicle));
      if (!strip) return;
      strip.hidden = !vehicle;
      if (!vehicle) return;
      strip.firstElementChild.textContent = vehicle.brand + ' ' + vehicle.model + ' · ' + vehicle.engine;
      strip.lastElementChild.textContent = vehicle.stage1HP + ' CP estimat';
    };
  }

  function initPicker(calc, selects) {
    const root = calc && calc.querySelector('.pick');
    const form = calc && calc.querySelector('.calc__form');
    if (!root || !form) return { render: function () {}, off: function () {} };

    const total = selects.length;
    const back = root.querySelector('.pick__back');
    const count = root.querySelector('.pick__count');
    const title = root.querySelector('.pick__title');
    const segments = Array.from(root.querySelectorAll('.pick__bar i'));
    const path = root.querySelector('.pick__path');
    const search = root.querySelector('.pick__search');
    const filter = search.querySelector('input');
    const tiles = root.querySelector('.pick__tiles');
    const empty = root.querySelector('.pick__empty');
    const reset = root.querySelector('.pick__reset');

    let shownStep = 0;
    let showAll = false;
    let moved = false;

    function currentStep() {
      const open = selects.findIndex(function (select) { return !select.value; });
      return open === -1 ? total : open;
    }

    function choose(step, value) {
      moved = true;
      selects[step].value = value;
      selects[step].dispatchEvent(new Event('change', { bubbles: true }));
    }

    function addTile(label, onPick, modifier) {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'pick__tile' + (modifier ? ' ' + modifier : '');
      tile.textContent = label;
      tile.addEventListener('click', onPick);
      tiles.appendChild(tile);
    }

    function render() {
      if (selects[0].disabled) return;
      const step = currentStep();
      const done = step === total;
      if (step !== shownStep) {
        shownStep = step;
        showAll = false;
        filter.value = '';
      }

      const options = done ? [] : Array.from(selects[step].options)
        .map(function (option) { return option.value; })
        .filter(Boolean);
      const query = filter.value.trim().toLowerCase();
      const popular = POPULAR_BRANDS.filter(function (brand) { return options.indexOf(brand) !== -1; });
      let list = options;
      if (query) {
        list = options.filter(function (value) { return value.toLowerCase().indexOf(query) !== -1; });
      } else if (step === 0 && !showAll && popular.length) {
        list = popular;
      }

      count.textContent = done ? 'Gata, ' + total + ' din ' + total : 'Pasul ' + (step + 1) + ' din ' + total;
      title.textContent = done ? DONE_TITLE : STEP_TITLES[step];
      segments.forEach(function (segment, i) { segment.classList.toggle('is-on', i <= step); });
      path.textContent = selects.slice(0, step).map(function (select) { return select.value; }).join(' · ');
      path.hidden = done || step === 0;
      back.hidden = step === 0;
      search.hidden = options.length <= LONG_LIST;
      reset.hidden = !done;

      tiles.textContent = '';
      tiles.hidden = done;
      tiles.classList.toggle('pick__tiles--wide', step >= WIDE_FROM_STEP);
      list.forEach(function (value) {
        addTile(value, function () { choose(step, value); });
      });
      if (!query && list.length < options.length) {
        addTile('Toate (' + options.length + ')', function () {
          showAll = true;
          moved = true;
          render();
        }, 'pick__tile--more');
      }
      empty.hidden = done || list.length > 0;

      if (!moved) return;
      moved = false;
      title.focus({ preventScroll: true });
      if (!done) root.scrollIntoView({ block: 'nearest' });
    }

    form.addEventListener('change', render);
    filter.addEventListener('input', render);
    back.addEventListener('click', function () { choose(currentStep() - 1, ''); });
    reset.addEventListener('click', function () { choose(0, ''); });
    calc.classList.add('is-picker');

    return {
      render: render,
      off: function () { calc.classList.remove('is-picker'); }
    };
  }

  function showResult(vehicle, result, carry) {
    const hpGain = vehicle.stage1HP - vehicle.stockHP;
    const hpPercent = Math.round((hpGain / vehicle.stockHP) * 100);
    const nmGain = vehicle.stage1Nm - vehicle.stockNm;
    const nmPercent = Math.round((nmGain / vehicle.stockNm) * 100);
    const url = RXR.whatsappUrl(
      'Buna! Sunt interesat de Stage 1 pentru ' + vehicle.brand + ' ' + vehicle.model + ', ' + vehicle.engine +
      '. Calculatorul estimeaza ' + vehicle.stage1HP + ' CP si ' + vehicle.stage1Nm + ' Nm.'
    );

    setText('result-vehicle-name', vehicle.brand + ' ' + vehicle.model);
    setText('result-vehicle-year', vehicle.engine + ' • ' + vehicle.generation);
    setText('result-stock-hp', vehicle.stockHP);
    setText('result-stage1-hp', vehicle.stage1HP);
    setText('result-hp-gain', '+' + hpGain + ' CP (+' + hpPercent + '%)');
    setText('result-stock-nm', vehicle.stockNm);
    setText('result-stage1-nm', vehicle.stage1Nm);
    setText('result-nm-gain', '+' + nmGain + ' Nm (+' + nmPercent + '%)');
    document.getElementById('result-na-note').hidden = !vehicle.na;
    document.getElementById('whatsapp-cta').href = url;
    carry(vehicle, url);

    RXR.trackEvent('vehicle_lookup', {
      'event_category': 'lead_generation',
      'event_label': vehicle.brand + ' ' + vehicle.model + ' ' + vehicle.engine,
      'vehicle_brand': vehicle.brand,
      'vehicle_model': vehicle.model,
      'hp_gain': hpGain,
      'hp_gain_percent': hpPercent,
      'value': 5
    });
    RXR.trackConversion('vehicle_lookup');

    result.classList.remove('hidden');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(function () {
      result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    }, 100);
  }

  function initVehicleLookup(selects, result, carry) {
    if (typeof vehicleDatabase === 'undefined') return;

    function matching(depth) {
      return vehicleDatabase.filter(function (v) {
        return (depth < 1 || v.brand === selects[0].value) &&
          (depth < 2 || v.model === selects[1].value) &&
          (depth < 3 || v.generation === selects[2].value);
      });
    }

    function optionsFor(depth) {
      const rows = matching(depth);
      if (depth === 0) return unique(rows.map(function (v) { return v.brand; })).sort(byText);
      if (depth === 1) return unique(rows.map(function (v) { return v.model; })).sort(byText);
      if (depth === 2) {
        return unique(rows.map(function (v) { return v.generation; })).sort(function (a, b) {
          return startYear(a) - startYear(b) || byText(a, b);
        });
      }
      return rows
        .slice()
        .sort(function (a, b) { return a.stockHP - b.stockHP || byText(a.engine, b.engine); })
        .map(function (v) { return v.engine; });
    }

    selects.forEach(function (select, depth) {
      select.addEventListener('change', function () {
        for (let i = depth + 1; i < selects.length; i++) fillSelect(selects[i], PLACEHOLDERS[i], []);
        result.classList.add('hidden');
        carry(null);
        if (!select.value) return;

        if (depth < selects.length - 1) {
          fillSelect(selects[depth + 1], PLACEHOLDERS[depth + 1], optionsFor(depth + 1));
          return;
        }
        const vehicle = matching(3).find(function (v) { return v.engine === select.value; });
        if (vehicle) showResult(vehicle, result, carry);
      });
    });

    fillSelect(selects[0], PLACEHOLDERS[0], optionsFor(0));
  }

  function loadDatabase(onReady, onError) {
    if (typeof vehicleDatabase !== 'undefined') {
      onReady();
      return;
    }
    const script = document.createElement('script');
    script.src = DATABASE_URL;
    script.onload = onReady;
    script.onerror = onError;
    document.body.appendChild(script);
  }

  function start() {
    const section = document.getElementById('calculator');
    const result = document.getElementById('vehicle-result');
    const selects = SELECT_IDS.map(function (id) { return document.getElementById(id); });
    if (!section || !result || selects.some(function (select) { return !select; })) return;

    const carry = initCarry();
    const picker = initPicker(section.querySelector('[data-picker]'), selects);

    let started = false;
    function go() {
      if (started) return;
      started = true;
      loadDatabase(function () {
        initVehicleLookup(selects, result, carry);
        picker.render();
      }, function () {
        selects[0].options[0].textContent = 'Calculatorul nu s-a încărcat';
        picker.off();
      });
    }

    section.addEventListener('pointerdown', go, { once: true });
    section.addEventListener('focusin', go, { once: true });
    RXR.whenNear(section, '600px', go);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
