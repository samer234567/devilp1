
let imageLinks = ['test.png']
objectVideoLinks = ['https://www.aliman-group.com/QR/html/37722.html', 'https://www.youtube.com/watch?v=OXZNOmDo4cM']
onclickVideoLinks = ['https://www.aliman-group.com/QR/html/37722.html', 'https://www.youtube.com/watch?v=XSzWNv0eZYk= 0m0s', 'https://www.youtube.com/watch?v=v64KOxKVLVg= 0m0s']
otherLinks = []
// تعديل المصفوفة الأولى
objectVideoLinks = objectVideoLinks.map(link => {
  if (link.includes('youtube')) {
    return link
      .replace('youtube', 'alkitab-alnatiq')   // استبدال كلمة youtube
      .replace('watch?v', 'watch?vd');         // استبدال watch?v بـ watch?vd
  }
  return link; // إن لم يجد "youtube" يترك الرابط كما هو
});

// تعديل المصفوفة الثانية
onclickVideoLinks = onclickVideoLinks.map(link => {
  if (link.includes('youtube')) {
    return link.replace('youtube', 'alkitab-alnatiq'); // فقط استبدال كلمة youtube
  }
  return link;
});

// upper
let nav = document.createElement('div')
nav.className = "nav"

let nAndD = document.createElement('label')
nAndD.className = "bb8-toggle"
nAndD.innerHTML = `
<input class="bb8-toggle__checkbox" type="checkbox">
      <div class="bb8-toggle__container">
        <div class="bb8-toggle__scenery">
          <div class="bb8-toggle__star"></div>
          <div class="bb8-toggle__star"></div>
          <div class="bb8-toggle__star"></div>
          <div class="bb8-toggle__star"></div>
          <div class="bb8-toggle__star"></div>
          <div class="bb8-toggle__star"></div>
          <div class="bb8-toggle__star"></div>
          <div class="tatto-1"></div>
          <div class="tatto-2"></div>
          <div class="gomrassen"></div>
          <div class="hermes"></div>
          <div class="chenini"></div>
          <div class="bb8-toggle__cloud"></div>
          <div class="bb8-toggle__cloud"></div>
          <div class="bb8-toggle__cloud"></div>
        </div>
        <div class="bb8">
          <div class="bb8__head-container">
            <div class="bb8__antenna"></div>
            <div class="bb8__antenna"></div>
            <div class="bb8__head"></div>
          </div>
          <div class="bb8__body"></div>
        </div>
        <div class="artificial__hidden">
          <div class="bb8__shadow"></div>
        </div>
      </div>
`
let wrapper = document.createElement('ul');
wrapper.className = 'wrapper';
wrapper.innerHTML = `
  <li class="icon facebook">
    <a href="https://www.facebook.com/YourPageHere" target="_blank">
      <span class="tooltip">Facebook</span>
      <svg
        viewBox="0 0 320 512"
        height="1.2em"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"
        ></path>
      </svg>
    </a>
  </li>

  <li class="icon twitter">
    <a href="https://twitter.com/YourProfileHere" target="_blank">
      <span class="tooltip">Twitter</span>
      <svg
        height="1.8em"
        fill="currentColor"
        viewBox="0 0 48 48"
        xmlns="http://www.w3.org/2000/svg"
        class="twitter"
      >
        <path
          d="M42,12.429c-1.323,0.586-2.746,0.977-4.247,1.162c1.526-0.906,2.7-2.351,3.251-4.058c-1.428,0.837-3.01,1.452-4.693,1.776C34.967,9.884,33.05,9,30.926,9c-4.08,0-7.387,3.278-7.387,7.32c0,0.572,0.067,1.129,0.193,1.67c-6.138-0.308-11.582-3.226-15.224-7.654c-0.64,1.082-1,2.349-1,3.686c0,2.541,1.301,4.778,3.285,6.096c-1.211-0.037-2.351-0.374-3.349-0.914c0,0.022,0,0.055,0,0.086c0,3.551,2.547,6.508,5.923,7.181c-0.617,0.169-1.269,0.263-1.941,0.263c-0.477,0-0.942-0.054-1.392-0.135c0.94,2.902,3.667,5.023,6.898,5.086c-2.528,1.96-5.712,3.134-9.174,3.134c-0.598,0-1.183-0.034-1.761-0.104C9.268,36.786,13.152,38,17.321,38c13.585,0,21.017-11.156,21.017-20.834c0-0.317-0.01-0.633-0.025-0.945C39.763,15.197,41.013,13.905,42,12.429"
        ></path>
      </svg>
    </a>
  </li>

  <li class="icon instagram">
    <a href="https://www.instagram.com/YourProfileHere" target="_blank">
      <span class="tooltip">Instagram</span>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        height="1.2em"
        fill="currentColor"
        class="bi bi-instagram"
        viewBox="0 0 16 16"
      >
        <path
          d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"
        ></path>
      </svg>
    </a>
  </li>

  <!-- ✅ أيقونة رابعة جديدة -->
  <li class="icon website">
    <a href="https://www.aliman-group.com/QR/index.php?id=100721" target="_blank">
      <span class="tooltip">الكتاب الناطق</span>
      <img
        src="download.png"
        alt="Website Icon"
        width="24"
        height="24"
      />
    </a>
  </li>
`;
nav.appendChild(nAndD)
nav.appendChild(wrapper)

document.body.appendChild(nav)
// 




///button to up/ 
let toUp = document.createElement('button');
toUp.className = 'button';
toUp.innerHTML = `
 <svg viewBox="0 0 384 512" class="svgIcon">
   <path
     d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
   ></path>
 </svg>
`;
document.body.appendChild(toUp);
function toggleBackToTop() {
  if (window.scrollY > window.innerHeight) {
    toUp.classList.add('show');
  } else {
    toUp.classList.remove('show');
  }
}
window.addEventListener('scroll', toggleBackToTop);
toggleBackToTop();
toUp.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  toUp.blur();
});
toUp.addEventListener('touchstart', () => {
  toUp.classList.add('active');
});
toUp.addEventListener('touchend', () => {
  setTimeout(() => toUp.classList.remove('active'), 2000);
});





// mian page
// ابني الحاوية والطبقة كما كتبت:
const container = document.createElement('div');
container.className = 'container';

const starsLayer = document.createElement('div');
starsLayer.className = 'stars';
container.appendChild(starsLayer);



// أنشئ N شهاب داخل .stars بعشوائية مضبوطة
const STAR_COUNT = 50;

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

for (let i = 0; i < STAR_COUNT; i++) {
  const star = document.createElement('div');
  star.className = 'star';

  // ضبط المتغيرات باستخدام CSS variables لكل عنصر
  // طول الذيل بوحدة em (قريب من SCSS السابق 5em ~ 7.5em)
  star.style.setProperty('--star-tail-length', `${rand(5, 7.5).toFixed(2)}em`);
  // الارتفاع ثابت 2px (يمكن تغييره)
  star.style.setProperty('--star-tail-height', `2px`);
  // عرض نواة الشهاب
  star.style.setProperty('--star-width', `calc(var(--star-tail-length) / 6)`);
  // الموضع الرأسي بوحدة vh داخل الحاوية (0%..100%)
  star.style.setProperty('--top-offset', `${rand(0, 100).toFixed(2)}vh`);
  // اللون (يمكن تغييره لكل نيزك إن أردت)
  star.style.setProperty('--star-color', `rgba(255,255,255,0.9)`);
  // زمن الحركة والتأخير
  const fallDur = rand(6, 12).toFixed(2); // ثوانٍ
  const fallDelay = rand(0, 10).toFixed(2);
  star.style.setProperty('--fall-duration', `${fallDur}s`);
  star.style.setProperty('--tail-fade-duration', `${fallDur}s`);
  star.style.setProperty('--fall-delay', `${fallDelay}s`);

  starsLayer.appendChild(star);
}






let page = document.createElement('div')
page.className = 'card'
page.innerHTML = `<div class="bg"></div>
      <div class="blob"></div>
      <div class="test"></div>
      `

for (let i = 0; i < imageLinks.length; i++) {
  let newimage = document.createElement('div');
  newimage.className = "image-wrapper";
  newimage.innerHTML = `
    <div>
      <img src="${imageLinks[i]}" alt="عرض الصورة ${i + 1}">
    </div>
  `;
  newimage.addEventListener('click', () => {
    window.open(imageLinks[i], '_blank');
  });
  page.appendChild(newimage);
}
for (let i = 0; i < objectVideoLinks.length; i++) {
  let newvideoicon = document.createElement('button'); // ✅ استخدم عنصر حقيقي
  newvideoicon.className = "newvideoicon";
  newvideoicon.innerHTML = `
    <svg viewBox="0 0 448 512" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="28px">
      <path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z" fill="currentColor"></path>
    </svg>
  `;
  let clickvideo = document.createElement('div');
  clickvideo.className = 'btncontenar'
  clickvideobtn = document.createElement('div');
  clickvideobtn.className = 'btn';
  clickvideotext = document.createTextNode('شاهد')
  clickvideobtn.appendChild(clickvideotext)
  clickvideo.appendChild(clickvideobtn)

  // ✅ عند الضغط، يفتح الفيديو المناسب من المصفوفة
  newvideoicon.addEventListener('click', () => {
    window.open(objectVideoLinks[i], '_blank');
  });
  clickvideobtn.addEventListener('click', () => {
    window.open(objectVideoLinks[i], '_blank');
  });
  page.appendChild(newvideoicon);
  page.appendChild(clickvideo);
}



// الفيديو الثابت الذي سيُستخدم كأيقونة متحركة
let videoIconSrc = "avideo.mp4"; // ✅ غيّر هذا إلى اسم ملف الفيديو الثابت لديك

for (let i = 0; i < onclickVideoLinks.length; i++) {
  let newvideo = document.createElement('div');
  newvideo.className = "video-wrapper";

  // إنشاء أيقونة الفيديو التي تعمل تلقائيًا وتفتح الرابط المقابل
  newvideo.innerHTML = `
    <a href="${onclickVideoLinks[i]}" target="_blank">
      <video class="autoplay-video" autoplay muted loop playsinline preload="auto">
        <source src="${videoIconSrc}" type="video/mp4">
        متصفحك لا يدعم تشغيل الفيديو.
      </video>
    </a>
  `;
  newvideo.addEventListener('click', () => {
    window.open(onclickVideoLinks[i], '_blank');
  });
  let vrbtncontanier = document.createElement('div')
  vrbtncontanier.className = 'vrbtncontanier';
  let vrbtn = document.createElement('button')
  vrbtn.className = 'vrbtn'
  let vrtext = document.createTextNode('جرب')
  vrbtn.appendChild(vrtext)
  vrbtncontanier.appendChild(vrbtn)
  vrbtn.addEventListener('click', () => {
    window.open(onclickVideoLinks[i], '_blank');
  });

  page.appendChild(newvideo);
  page.appendChild(vrbtncontanier);
}
container.appendChild(page);
// إنشاء الزر
let whatsup = document.createElement('button');
whatsup.className = 'button2';
whatsup.id = "whatsappButton";
whatsup.innerHTML = `
    WhatsApp
    <svg viewBox="0 0 48 48" y="0px" x="0px" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98c-0.001,0,0,0,0,0h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303z" fill="#fff"></path>
        <path d="M4.868,43.803c-0.132,0-0.26-0.052-0.355-0.148c-0.125-0.127-0.174-0.312-0.127-0.483l2.639-9.636c-1.636-2.906-2.499-6.206-2.497-9.556C4.532,13.238,13.273,4.5,24.014,4.5c5.21,0.002,10.105,2.031,13.784,5.713c3.679,3.683,5.704,8.577,5.702,13.781c-0.004,10.741-8.746,19.48-19.486,19.48c-3.189-0.001-6.344-0.788-9.144-2.277l-9.875,2.589C4.953,43.798,4.911,43.803,4.868,43.803z" fill="#fff"></path>
        <path d="M24.014,5c5.079,0.002,9.845,1.979,13.43,5.566c3.584,3.588,5.558,8.356,5.556,13.428c-0.004,10.465-8.522,18.98-18.986,18.98h-0.008c-3.177-0.001-6.3-0.798-9.073-2.311L4.868,43.303l2.694-9.835C5.9,30.59,5.026,27.324,5.027,23.979C5.032,13.514,13.548,5,24.014,5" fill="#cfd8dc"></path>
        <path d="M35.176,12.832c-2.98-2.982-6.941-4.625-11.157-4.626c-8.704,0-15.783,7.076-15.787,15.774c-0.001,2.981,0.833,5.883,2.413,8.396l0.376,0.597l-1.595,5.821l5.973-1.566l0.577,0.342c2.422,1.438,5.2,2.198,8.032,2.199h0.006c8.698,0,15.777-7.077,15.78-15.776C39.795,19.778,38.156,15.814,35.176,12.832z" fill="#40c351"></path>
        <path clip-rule="evenodd" d="M19.268,16.045c-0.355-0.79-0.729-0.806-1.068-0.82c-0.277-0.012-0.593-0.011-0.909-0.011c-0.316,0-0.83,0.119-1.265,0.594c-0.435,0.475-1.661,1.622-1.661,3.956c0,2.334,1.7,4.59,1.937,4.906c0.237,0.316,3.282,5.259,8.104,7.161c4.007,1.58,4.823,1.266,5.693,1.187c0.87-0.079,2.807-1.147,3.202-2.255c0.395-1.108,0.395-2.057,0.277-2.255c-0.119-0.198-0.435-0.316-0.909-0.554s-2.807-1.385-3.242-1.543c-0.435-0.158-0.751-0.237-1.068,0.238c-0.316,0.474-1.225,1.543-1.502,1.859c-0.277,0.317-0.554,0.357-1.028,0.119c-0.474-0.238-2.002-0.738-3.815-2.354c-1.41-1.257-2.362-2.81-2.639-3.285c-0.277-0.474-0.03-0.731,0.208-0.968c0.213-0.213,0.474-0.554,0.712-0.831c0.237-0.277,0.316-0.475,0.474-0.791c0.158-0.317,0.079-0.594-0.04-0.831C20.612,19.329,19.69,16.983,19.268,16.045z" fill-rule="evenodd" fill="#fff"></path>
    </svg>
`;

// 🔹 رقم الواتساب بصيغة دولية (بدون + أو 0)
const whatsappNumber = "963939979761"; // ضع رقمك هنا
// 🔹 نص الرسالة الافتراضية
const message = encodeURIComponent("مرحبًا أود التحدث معكم بخصوص خدماتكم.");

// 🔹 إضافة الزر داخل الصفحة أولًا
container.appendChild(whatsup);


// 🔹 الآن اربط حدث الضغط
whatsup.addEventListener("click", () => {
  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
});


document.body.appendChild(container)











// === تبديل بين الوضع الليلي والنهاري + كارد مميز + عكس ألوان الأزرار ===
const toggle = nAndD.querySelector('.bb8-toggle__checkbox');

// 🔹 دالة لتحديث ألوان الأزرار حسب الوضع الحالي
function updateButtonsForMode(isNight) {
  const buttons = document.querySelectorAll('.btncontenar .btn');
  buttons.forEach(btn => {
    if (isNight) {
      // 🌙 الوضع الليلي: عكس الألوان
      btn.style.backgroundColor = 'rgb(234, 234, 234)';
      btn.style.color = 'rgb(14, 14, 26)';
      btn.style.boxShadow = '0px 0px 30px #1f4c65';
    } else {
      // ☀️ الوضع النهاري: الألوان الأصلية
      btn.style.backgroundColor = 'rgb(14, 14, 26)';
      btn.style.color = 'rgb(234, 234, 234)';
      btn.style.boxShadow = '0px 0px 30px #1f4c65';
    }
  });
}

// 🔹 عند التبديل بالزر
toggle.addEventListener('change', () => {
  const starsLayer = container.querySelector('.stars');
  const card = container.querySelector('.card');

  if (toggle.checked) {
    // 🌙 الوضع الليلي
    if (starsLayer) {
      starsLayer.style.display = 'block';
      const stars = starsLayer.querySelectorAll('.star');
      stars.forEach(star => (star.style.animation = '')); // إعادة تشغيل الأنيميشن
    }
    if (card) {
      // 🌌 كارد ليلي شفاف متوهّج
      card.style.background = 'none';
      card.style.border = '2px solid rgba(0, 180, 255, 0.8)';
      card.style.boxShadow = '0 0 25px rgba(0, 180, 255, 0.35)';
      card.style.backdropFilter = 'none';
      card.style.transition = 'all 0.4s ease';
    }

    // خلفية متدرجة للّيل
    container.style.background =
      'radial-gradient(ellipse at bottom, #0d1d31 0%, #0c0d13 100%)';

    updateButtonsForMode(true); // تحديث الأزرار

  } else {
    // ☀️ الوضع النهاري
    if (starsLayer) {
      starsLayer.style.display = 'none';
      const stars = starsLayer.querySelectorAll('.star');
      stars.forEach(star => (star.style.animation = 'none')); // إيقاف الأنيميشن
    }

    if (card) {
      // 🎨 كارد نهاري فخم وسريع الأداء
      card.style.width = '100%';
      card.style.minHeight = '90vh';
      card.style.borderRadius = '30px';
      card.style.background = '#F2EDFF'; // لون ناعم موحّد
      card.style.boxShadow = '0 0 40px rgba(122, 24, 229, 0.3)';
      card.style.border = '1px solid rgba(122, 24, 229, 0.3)';
      card.style.transition = 'box-shadow 0.3s ease, border-color 0.3s ease';
      card.style.backdropFilter = 'none'; // 🚫 ألغينا الضبابية لأنها بطيئة

      // 🪄 تأثير hover خفيف بدون رفع
      card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 0 60px rgba(204, 192, 217, 0.5)';
        card.style.borderColor = 'rgba(122, 24, 229, 0.5)';
      });
      card.addEventListener('mouseleave', () => {
        card.style.boxShadow = '0 0 40px rgba(122, 24, 229, 0.3)';
        card.style.borderColor = 'rgba(122, 24, 229, 0.3)';
      });
    }

    // خلفية نهارية ثابتة أنيقة
    container.style.background = '#4F4E68';
    container.style.backgroundImage = 'none';

    updateButtonsForMode(false); // تحديث الأزرار
  }
});

// ✅ تطبيق الحالة الصحيحة فور تحميل الصفحة
requestAnimationFrame(() => {
  toggle.dispatchEvent(new Event('change', { bubbles: true }));
});
