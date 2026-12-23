const topics = [
  { id:"balance", title:"فنّ التوازن", desc:"كيف تختارين قطعة محورية وتمنحين بقية التفاصيل مساحة للتنفس." },
  { id:"necklines", title:"القلائد والياقات", desc:"اختيار طول القلادة بما ينسجم مع شكل فتحة الملابس." },
  { id:"metals", title:"لغة المعادن", desc:"مزج الذهبي والفضي بانسجام من خلال تكرار لون أو تفصيل رابط." },
  { id:"occasion", title:"من النهار إلى المساء", desc:"تعديل حضور الإكسسوارات حسب الإضاءة وطبيعة المناسبة." },
  { id:"care", title:"طقوس العناية", desc:"عادات بسيطة تساعد على الحفاظ على القطع ومظهرها." },
  { id:"personal", title:"بصمتكِ الخاصة", desc:"بناء أسلوب شخصي بدل اتباع كل صيحة عابرة." }
];
const advice = {
  occasion: {
    day: "لإطلالة نهارية: اختاري قطعة أو قطعتين خفيفتين، ووازني بين الراحة والبساطة. اتركي التفصيل الأكثر لفتاً للنظر هو نقطة التركيز.",
    evening: "للمساء: يمكنكِ رفع مستوى اللمعان أو اختيار قطعة أكثر حضوراً. إن كانت الأقراط بارزة، خففي من حضور القلادة.",
    formal: "للمناسبات الرسمية: ابحثي عن انسجام الخامات والألوان، واختاري قطعة محورية واحدة حتى تبدو الإطلالة مدروسة."
  },
  neckline: {
    open: "الياقة المفتوحة تمنح مساحة لقلادة قصيرة أو طبقات متدرجة. راقبي المسافة بين القلادة وحافة الياقة.",
    high: "مع الياقة العالية، قد تكون الأقراط أو السوار نقطة التركيز الأجمل، دون ازدحام حول الرقبة.",
    v: "مع ياقة V، يمكن لقلادة تتبع خط الياقة أن تبدو متوازنة؛ اختاري طولاً لا يختفي داخل الملابس."
  },
  metal: {
    gold: "الذهبي ينسجم مع الدرجات الدافئة والعاجية والبنية، ويمنح الإطلالة دفئاً بصرياً.",
    silver: "الفضي ينسجم غالباً مع الدرجات الباردة والأبيض والأسود، ويمنح إحساساً هادئاً ونظيفاً.",
    mixed: "لجمع المعدنين، كرري كل لون مرة أخرى أو اختاري قطعة تجمعهما. وجود رابط بصري يجعل المزج مقصوداً."
  }
};
export function mountMaisonExperience() {
  const main = document.querySelector("main");
  if (!main || document.querySelector("#maison-experience")) return;
  const section = document.createElement("section");
  section.id = "maison-experience";
  section.className = "maison-experience";
  section.innerHTML = `
    <div class="maison-heading"><p class="eyebrow">THE VELVORIA EDIT · دليل الذوق</p><p class="maison-kicker">أسلوبكِ يبدأ من التفاصيل</p><h2>اكتشفي فنّ اختيار القطعة المناسبة</h2><p>مساحة هادئة للإلهام والمعرفة، تساعدكِ على اتخاذ اختيارات تعبّر عنكِ.</p></div>
    <div class="maison-feature-grid">
      <article class="maison-feature maison-feature-large"><img src="https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=85" alt="تفاصيل مجوهرات ذهبية على خلفية أنيقة" loading="lazy"><div><span>01 · STYLE NOTES</span><h3>الجمال في التوازن</h3><p>ليس المطلوب أن ترتدي كل ما تحبين في وقت واحد؛ امنحي القطعة المفضلة فرصة لتُرى.</p></div></article>
      <article class="maison-feature"><img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=85" alt="تفاصيل إكسسوارات راقية" loading="lazy"><div><span>02 · THE DETAILS</span><h3>تفاصيل تصنع الفرق</h3><p>اختاري التناسق في الحجم واللون والملمس، لا التطابق الحرفي.</p></div></article>
      <article class="maison-feature"><img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=900&q=85" alt="قطع إكسسوارات بتصميم أنيق" loading="lazy"><div><span>03 · YOUR SIGNATURE</span><h3>ذوق يشبهكِ</h3><p>الصيحات مصدر إلهام، أما الأسلوب الحقيقي فيبدأ مما يمنحكِ الثقة.</p></div></article>
    </div>
    <div class="advisor-panel" id="style-advisor"><div class="advisor-copy"><p class="eyebrow">THE STYLE CONSULTATION</p><h2>مستشارة أناقتكِ</h2><p>أجيبي عن ثلاثة اختيارات بسيطة لتحصلي على اقتراح تنسيق عملي.</p><div class="advisor-note">اقتراحات إرشادية قابلة للتعديل حسب ذوقكِ وراحتكِ.</div></div>
      <form class="advisor-form" id="advisor-form">
        <label>المناسبة<select name="occasion"><option value="day">إطلالة يومية</option><option value="evening">سهرة أو عشاء</option><option value="formal">مناسبة رسمية</option></select></label>
        <label>شكل الياقة<select name="neckline"><option value="open">مفتوحة أو دائرية</option><option value="high">عالية أو مغلقة</option><option value="v">ياقة V</option></select></label>
        <label>المعدن الذي تفضلينه<select name="metal"><option value="gold">ذهبي</option><option value="silver">فضي</option><option value="mixed">أحب المزج بينهما</option></select></label>
        <button class="advisor-submit" type="submit">اكتشفي اقتراحكِ <span>✦</span></button>
      </form>
      <div class="advisor-result" id="advisor-result" aria-live="polite"><span>YOUR PERSONAL STYLE NOTE</span><p>اختياراتكِ ستتحول هنا إلى اقتراح تنسيق خاص بهذه الإطلالة.</p></div>
    </div>
    <div class="edit-section"><div class="edit-title"><p class="eyebrow">A LITTLE KNOWLEDGE, A LASTING STYLE</p><h2>مكتبة الأناقة</h2><p>موضوعات قصيرة، واضحة، يمكنكِ العودة إليها كلما احتجتِ إلى فكرة.</p></div><div class="topic-list">${topics.map((t,i)=>`<details class="topic-card"><summary><span>0${i+1}</span><strong>${t.title}</strong><i>+</i></summary><p>${t.desc}</p></details>`).join("")}</div></div>
    <div class="velvoria-manifesto"><span>✧</span><p>Elegance is an attitude.</p><h2>الأناقة ليست كثرة التفاصيل، بل حسن اختيارها.</h2><span>MISS VELVORIA · MAISON DE JOAILLERIE</span></div>
  `;
  main.appendChild(section);
  const form = section.querySelector("#advisor-form");
  form.addEventListener("submit", event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    const result = section.querySelector("#advisor-result");
    result.innerHTML = `<span>YOUR PERSONAL STYLE NOTE</span><h3>اقتراحكِ لهذا اليوم</h3><p>${advice.occasion[values.occasion]}</p><p>${advice.neckline[values.neckline]}</p><p>${advice.metal[values.metal]}</p><small>تذكّري: هذه مبادئ مرنة وليست قواعد ملزمة. اختاري دائماً ما يشبهكِ.</small>`;
    result.classList.add("is-revealed");
  });
}
