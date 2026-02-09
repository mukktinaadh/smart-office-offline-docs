let quill;
let currentDocId = null;

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Quill editor (local bundle)
  quill = new Quill('#editor', {
    theme: 'snow',
    modules: {
      toolbar: [
        [{ 'header': [1, 2, 3, false] }],
        ['bold', 'italic', 'underline'],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        [{ 'align': [] }],
        ['clean']
      ]
    }
  });

  document.getElementById('btn-new').addEventListener('click', newDocument);
  document.getElementById('btn-save').addEventListener('click', saveDocument);
  document.getElementById('btn-load').addEventListener('click', loadDocuments);
  document.getElementById('btn-memo').addEventListener('click', loadMemoTemplate);
});

function newDocument() {
  currentDocId = null;
  document.getElementById('doc-title').value = '';
  quill.setContents([]);
  showStatus('New document created');
}

async function saveDocument() {
  const title = document.getElementById('doc-title').value.trim();
  if (!title) {
    showStatus('Please enter a title', 'error');
    return;
  }

  const content = quill.getContents();
  const url = currentDocId 
    ? `/api/documents/${currentDocId}` 
    : '/api/documents';
  const method = currentDocId ? 'PUT' : 'POST';

  try {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content })
    });

    const data = await response.json();
    if (data.id) currentDocId = data.id;
    showStatus('Document saved successfully');
  } catch (error) {
    showStatus('Failed to save document', 'error');
  }
}

async function loadDocuments() {
  try {
    const response = await fetch('/api/documents');
    const documents = await response.json();

    const list = documents.map(doc => 
      `<div class="doc-item" onclick="openDocument('${doc.id}')">
        <strong>${doc.title}</strong>
        <span>${new Date(doc.updatedAt).toLocaleString()}</span>
      </div>`
    ).join('');

    document.getElementById('doc-list').innerHTML = list || '<p>No documents found</p>';
    document.getElementById('modal').style.display = 'block';
  } catch (error) {
    showStatus('Failed to load documents', 'error');
  }
}

async function openDocument(id) {
  try {
    const response = await fetch(`/api/documents/${id}`);
    const doc = await response.json();

    currentDocId = doc.id;
    document.getElementById('doc-title').value = doc.title;
    quill.setContents(doc.content);

    document.getElementById('modal').style.display = 'none';
    showStatus('Document loaded');
  } catch (error) {
    showStatus('Failed to open document', 'error');
  }
}

async function loadMemoTemplate() {
  try {
    const response = await fetch('/api/templates/memo');
    const template = await response.json();

    const content = JSON.parse(JSON.stringify(template.content));
    content.ops = content.ops.map(op => {
      if (op.insert && op.insert.includes('{{DATE}}')) {
        op.insert = op.insert.replace('{{DATE}}', new Date().toLocaleDateString());
      }
      return op;
    });

    quill.setContents(content);
    showStatus('Memo template loaded');
  } catch (error) {
    showStatus('Failed to load template', 'error');
  }
}

function showStatus(message, type = 'success') {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = type;
  setTimeout(() => status.textContent = '', 3000);
}

document.addEventListener('click', (e) => {
  const modal = document.getElementById('modal');
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});
