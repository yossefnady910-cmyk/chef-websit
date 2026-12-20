// بيانات الأقسام: عدّل الأسماء والأوصاف براحتك
const MENU = {
  east: {
    "الكل": null,
    "كنافة": ["كنافة بالقشطة", "كنافة بالمكسرات", "كنافة نابلسية"],
    "بسبوسة": ["بسبوسة سادة", "بسبوسة بالقشطة", "بسبوسة بالمكسرات"],
    "بقلاوة": ["بقلاوة بالفستق", "بقلاوة بالجوز", "عش البلبل"],
    "قطايف": ["قطايف بالقشطة", "قطايف بالمكسرات"],
    "أم علي": ["أم علي بالمكسرات", "أم علي بالقشطة"]
  },
  west: {
    "الكل": null,
    "تورتات": ["تورتة شوكولاتة", "تورتة فراولة", "تورتة فستق", "تورتة لوتس"],
    "تشيز كيك": ["تشيز كيك توت", "تشيز كيك لوتس"],
    "باتيسري": ["قطع كراميل", "قطع شوكولاتة", "ميل فاي"],
    "ماكرون": ["ماكرون شوكولاتة", "ماكرون فانيليا"],
    "دونتس": ["دونتس سكر", "دونتس شوكولاتة"],
    "كرواسون": ["كرواسون سادة", "كرواسون شوكولاتة"]
  }
};

function renderGroup(group) {
  const data = MENU[group];
  const chips = document.querySelector(`.chips[data-group="${group}"]`);
  const list = document.getElementById(`items-${group}`);

  function show(cat) {
    const names = data[cat] || Object.values(data).filter(Boolean).flat();
    list.innerHTML = names.map(n => `<li>${n}</li>`).join("");
    chips.querySelectorAll(".chip").forEach(c =>
      c.setAttribute("aria-pressed", c.textContent === cat));
  }

  Object.keys(data).forEach(cat => {
    const b = document.createElement("button");
    b.className = "chip";
    b.type = "button";
    b.textContent = cat;
    b.addEventListener("click", () => show(cat));
    chips.appendChild(b);
  });
  show("الكل");
}

renderGroup("east");
renderGroup("west");

// قائمة الموبايل
const btn = document.getElementById("menuBtn");
const links = document.getElementById("links");
btn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
links.addEventListener("click", e => {
  if (e.target.tagName === "A") {
    links.classList.remove("open");
    btn.setAttribute("aria-expanded", false);
  }
});

// نموذج التواصل (تجريبي: لسه مش بيتبعت لأي مكان)
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const msg = document.getElementById("formMsg");
  if (!f.name.value.trim() || !f.phone.value.trim() || !f.msg.value.trim()) {
    msg.textContent = "املأ الاسم ورقم الموبايل والطلب.";
    return;
  }
  msg.textContent = "وصل طلبك، هنتواصل معاك قريب.";
  f.reset();
});

document.getElementById("year").textContent = new Date().getFullYear();
