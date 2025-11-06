
// 1) مسك عناصر الـ DOM
const titleInput = document.getElementById('note-title');
const contentInput = document.getElementById('note-content');
const addBtn = document.getElementById('add-note');
const notesContainer = document.getElementById('notes-container');

// 2) قراءة الملاحظات من localStorage أو بداية بمصفوفة فاضية
let notes = JSON.parse(localStorage.getItem('notes')) || [];

// 3) دالة للحفظ في localStorage
function saveNotes() {
  localStorage.setItem('notes', JSON.stringify(notes));
}

// 4) دالة لإنشاء عنصر HTML لبطاقة النوت (render)
function createNoteCard(note) {
  const card = document.createElement('div');
  card.className = 'note';
  card.dataset.id = note.id; // نخزن الـ id كـ data attribute

  // بنعرض العنوان والمحتوى وزرار الحذف
  card.innerHTML = `
    <h3>${escapeHtml(note.title)}</h3>
    <p>${escapeHtml(note.content)}</p>
    <button class="delete-btn" data-id="${note.id}" title="Delete note">×</button>
  `;
  return card;
}

// 5) دالة لعرض كل النوتس على الصفحة
function displayNotes() {
  notesContainer.innerHTML = ''; // نفِّي الحاجات القديمة
  if (notes.length === 0) {
    notesContainer.innerHTML = '<p class="text-muted">No notes yet. Add your first note!</p>';
    return;
  }

  // نرندر كل نوت كـ كارت
  notes.forEach(note => {
    const card = createNoteCard(note);
    notesContainer.appendChild(card);
  });
}

// 6) دالة لإضافة نوت جديدة
function addNote() {
  const title = titleInput.value.trim();
  const content = contentInput.value.trim();

  // validate بسيط
  if (title === '' && content === '') {
    alert('Please enter a title or some content for the note.');
    return;
  }

  const note = {
    id: Date.now().toString(), // معرف فريد بسيط
    title,
    content,
    createdAt: new Date().toISOString()
  };

  notes.unshift(note); // نضيف في الأول عشان الأحدث يطلع فوق
  saveNotes();
  displayNotes();

  // نفضي الحقول ونحط الفوكس على العنوان
  titleInput.value = '';
  contentInput.value = '';
  titleInput.focus();
}

// 7) دالة حذف نوت بناءً على id
function deleteNoteById(id) {
  notes = notes.filter(n => n.id !== id);
  saveNotes();
  displayNotes();
}

// 8) Event listeners
addBtn.addEventListener('click', addNote);

// إضافة عند الضغط Enter داخل textarea أو input (اختياري التحسين)
titleInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    e.preventDefault();
    // لو عايز Enter يضيف فورًا: 
    addNote();
  }
});

// Delegation: listener واحد على الحاوية لمعالجة حذف النوت
notesContainer.addEventListener('click', (e) => {
  const del = e.target.closest('.delete-btn');
  if (!del) return;
  const id = del.dataset.id;
  if (!id) return;
  // تأكيد الحذف
  if (confirm('Are you sure you want to delete this note?')) {
    deleteNoteById(id);
  }
});

// 9) وظيفة مساعدة: تأمين عرض نصوص HTML (escape) لمنع مشاكل لو المستخدم كتب <>
function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// 10) بداية التشغيل: عرض النوتس المحفوظة عند تحميل الصفحة
displayNotes();





