const express = require('express');
const fs = require('fs').promises;
const path = require('path');

const app = express();
const PORT = 3000;
const DOCS_DIR = path.join(__dirname, 'storage', 'documents');
const TEMPLATES_DIR = path.join(__dirname, 'storage', 'templates');

app.use(express.json());
app.use(express.static('public'));

// Ensure storage directories exist
(async () => {
  await fs.mkdir(DOCS_DIR, { recursive: true });
  await fs.mkdir(TEMPLATES_DIR, { recursive: true });
})();

// List all documents
app.get('/api/documents', async (req, res) => {
  try {
    const files = await fs.readdir(DOCS_DIR);
    const documents = await Promise.all(
      files
        .filter(f => f.endsWith('.json'))
        .map(async f => {
          const content = await fs.readFile(path.join(DOCS_DIR, f), 'utf-8');
          return JSON.parse(content);
        })
    );
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: 'Failed to load documents' });
  }
});

// Get single document
app.get('/api/documents/:id', async (req, res) => {
  try {
    const filePath = path.join(DOCS_DIR, `${req.params.id}.json`);
    const content = await fs.readFile(filePath, 'utf-8');
    res.json(JSON.parse(content));
  } catch (error) {
    res.status(404).json({ error: 'Document not found' });
  }
});

// Save new document
app.post('/api/documents', async (req, res) => {
  try {
    const { title, content, template } = req.body;
    const id = `doc_${Date.now()}`;
    const document = {
      id,
      title,
      content,
      template: template || null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const filePath = path.join(DOCS_DIR, `${id}.json`);
    await fs.writeFile(filePath, JSON.stringify(document, null, 2));
    res.json({ id, status: 'saved' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save document' });
  }
});

// Update existing document
app.put('/api/documents/:id', async (req, res) => {
  try {
    const { title, content } = req.body;
    const filePath = path.join(DOCS_DIR, `${req.params.id}.json`);
    const existing = JSON.parse(await fs.readFile(filePath, 'utf-8'));

    const updated = {
      ...existing,
      title,
      content,
      updatedAt: new Date().toISOString()
    };

    await fs.writeFile(filePath, JSON.stringify(updated, null, 2));
    res.json({ status: 'updated' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update document' });
  }
});

// Get template
app.get('/api/templates/:id', async (req, res) => {
  try {
    const filePath = path.join(TEMPLATES_DIR, `${req.params.id}.json`);
    const content = await fs.readFile(filePath, 'utf-8');
    res.json(JSON.parse(content));
  } catch (error) {
    res.status(404).json({ error: 'Template not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Smart Office running on http://localhost:${PORT}`);
});
