(function () {
  var STATIONS = [
    { f: '٩٨.٤', n: 'بداية', img: 'img/memory-02.jpg', src: 'audio/station-1.mp3',
      x: 'أول مرة قعدنا، والموسيقى كانت عالية لدرجة إننا كنا بنتكلم بالإشارات. ومحدش فينا كان عايز يمشي.' },
    { f: '١٠١.٢', n: 'ضحك', img: 'img/memory-07.jpg', src: 'audio/station-2.mp3',
      x: 'المحطة اللي بتشتغل لما نكون بنضحك على حاجة تافهة، وبنبص لبعض ونضحك تاني من غير سبب.' },
    { f: '١٠٤.٨', n: 'أغنيتك', img: 'img/memory-09.jpg', src: 'audio/station-3.mp3',
      x: 'الأغنية اللي بتقوليلي إنها بتفكرك فيّا. أنا بسمعها لوحدي عشان أفهم إنتي بتسمعي إيه بالظبط.' },
    { f: '١٠٧.١', n: 'كلام مش متقال', img: 'img/memory-14.jpg', src: 'audio/station-4.mp3',
      x: 'المحطة الهادية اللي بشغلها لما أحتاج أقول حاجة ومش عارف أبدأ. إنتي بتسمعيها من غير ما تعرفي.' }
  ];

  var audio = document.getElementById('audio');
  var freq = document.getElementById('freq');
  var sname = document.getElementById('sname');
  var needle = document.getElementById('needle');
  var lamp = document.getElementById('lamp');
  var knob = document.getElementById('knob');
  var power = document.getElementById('power');
  var presets = Array.prototype.slice.call(document.querySelectorAll('.preset'));
  var cimg = document.getElementById('cimg');
  var ck = document.getElementById('ck');
  var ct = document.getElementById('ct');
  var cx = document.getElementById('cx');

  var cur = 0;
  var on = false;
  var ctx = null;

  function staticNoise() {
    try {
      if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
      var dur = 0.26;
      var buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) * 0.35;
      var src = ctx.createBufferSource();
      src.buffer = buf;
      var lp = ctx.createBiquadFilter();
      lp.type = 'bandpass'; lp.frequency.value = 1400; lp.Q.value = 0.7;
      var g = ctx.createGain();
      g.gain.value = 0.28;
      src.connect(lp); lp.connect(g); g.connect(ctx.destination);
      src.start();
    } catch (e) {}
  }

  function paint(i) {
    var s = STATIONS[i];
    freq.textContent = s.f;
    sname.textContent = s.n;
    cimg.src = s.img; cimg.alt = s.n;
    ck.textContent = 'محطة ' + ['١','٢','٣','٤'][i] + ' · ' + s.f;
    ct.textContent = s.n;
    cx.textContent = s.x;
    presets.forEach(function (b, j) { b.setAttribute('aria-pressed', j === i ? 'true' : 'false'); });
    knob.style.transform = 'rotate(' + (-40 + i * 27) + 'deg)';
    var pct = 12 + i * 25;
    needle.style.right = pct + '%';
  }

  function play() {
    audio.src = STATIONS[cur].src;
    audio.play().then(function () {
      on = true;
      power.setAttribute('aria-pressed', 'true');
      lamp.classList.add('on');
    }).catch(function () {});
  }

  function tune(i) {
    if (i === cur && on) return;
    cur = (i + STATIONS.length) % STATIONS.length;
    paint(cur);
    staticNoise();
    if (on || power.getAttribute('aria-pressed') === 'true') play();
  }

  presets.forEach(function (b) {
    b.addEventListener('click', function () { tune(+b.getAttribute('data-i')); });
  });

  knob.addEventListener('click', function () { tune(cur + 1); });

  power.addEventListener('click', function () {
    if (on) {
      audio.pause(); on = false;
      power.setAttribute('aria-pressed', 'false');
      lamp.classList.remove('on');
    } else {
      play();
    }
  });

  paint(0);
})();
