// ==============================
// القائمة الرئيسية للموبايل
// ==============================
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle.addEventListener('click', () => {
    mainNav.classList.toggle('open');

    menuToggle.textContent =
        mainNav.classList.contains('open') ? '✕' : '☰';
});

// إغلاق القائمة بعد اختيار أي قسم
mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        menuToggle.textContent = '☰';
    });
});


// ==============================
// أسئلة اختبار المعلومات
// ==============================

const questions = [
    {
        q: 'ما الطبيعة الأساسية للاتحادات الطلابية وفق المادة الأولى؟',
        a: [
            'تنظيمات تربوية ديمقراطية داخل المدارس',
            'جهة لإصدار العقوبات',
            'نشاط للمتفوقين فقط',
            'مجموعة ترفيهية بلا تنظيم'
        ],
        correct: 0,
        why: 'المادة الأولى تصف الاتحادات بأنها تنظيمات تربوية ديمقراطية.'
    },

    {
        q: 'أي مادة تتناول أهداف الاتحادات الطلابية؟',
        a: [
            'المادة الأولى',
            'المادة الثانية',
            'المادة الثالثة',
            'المادة العاشرة'
        ],
        correct: 2,
        why: 'المادة الثالثة تعرض أهداف الاتحادات الطلابية.'
    },

    {
        q: 'أي سلوك يعبر عن مبدأ الحوار؟',
        a: [
            'رفض سماع أي رأي مختلف',
            'احترام الرأي والرأي الآخر',
            'فرض الرأي بالقوة',
            'تجاهل مقترحات الزملاء'
        ],
        correct: 1,
        why: 'احترام الرأي والرأي الآخر من المبادئ التي تؤكدها اللائحة.'
    },

    {
        q: 'ما التصرف الأنسب لتحويل فكرة طلابية إلى مبادرة؟',
        a: [
            'تنفيذها دون تنسيق',
            'نشرها كإشاعة',
            'مناقشتها وتقديمها عبر القنوات المدرسية',
            'إجبار الزملاء عليها'
        ],
        correct: 2,
        why: 'المشاركة المسؤولة تبدأ بمناقشة الفكرة وطرحها بالطرق التربوية المنظمة.'
    }
];


// ==============================
// المتغيرات الأساسية
// ==============================

let current = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById('questionText');
const answersBox = document.getElementById('answers');
const feedback = document.getElementById('feedback');
const nextBtn = document.getElementById('nextQuestion');

const progressText = document.getElementById('progressText');
const progressBar = document.getElementById('progressBar');


// ==============================
// عرض السؤال
// ==============================

function renderQuestion() {

    answered = false;

    const item = questions[current];

    questionText.textContent = item.q;

    progressText.textContent =
        `السؤال ${current + 1} من ${questions.length}`;

    progressBar.style.width =
        `${(current / questions.length) * 100}%`;

    feedback.textContent = 'اختار إجابة واحدة';

    nextBtn.disabled = true;

    nextBtn.textContent =
        current === questions.length - 1
            ? 'اعرض النتيجة'
            : 'التالي ←';

    answersBox.innerHTML = '';

    item.a.forEach((answer, index) => {

        const button = document.createElement('button');

        button.className = 'answer';
        button.type = 'button';
        button.textContent = answer;

        button.addEventListener('click', () => {
            chooseAnswer(index, button);
        });

        answersBox.appendChild(button);

    });
}


// ==============================
// التحقق من الإجابة
// ==============================

function chooseAnswer(index, button) {

    if (answered) return;

    answered = true;

    const item = questions[current];

    const all = [...answersBox.children];

    all.forEach((b, i) => {

        b.disabled = true;

        if (i === item.correct) {
            b.classList.add('correct');
        }

    });

    if (index === item.correct) {

        score++;

        feedback.textContent =
            'إجابة صحيحة! ' + item.why;

    } else {

        button.classList.add('wrong');

        feedback.text
