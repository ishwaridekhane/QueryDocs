import { Component, signal, OnInit } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  template: `
    <header>
      <div class="brand">Query<span>Docs</span></div>
      <div class="tag">INTELLIGENT DOCUMENT SEARCH</div>
    </header>

    <main>
      <section class="hero">
        <div class="eyebrow">AI-POWERED KNOWLEDGE ASSISTANT</div>
        <h1>Turn documents into conversations.</h1>
        <p>Upload your documents, ask questions and discover relevant insights with source-backed AI answers.</p>
      </section>

      <div class="workspace">
        <aside class="panel">
          <h2>Document Library</h2>
          <p class="muted">PDF or TXT - up to 5 MB</p>

          <label class="upload">
            <strong>Upload document</strong>
            <input type="file" accept=".pdf,.txt"
              (change)="upload($event)" [disabled]="busy()">
          </label>

          @for (doc of documents(); track doc.id) {
            <button class="document"
              [class.active]="selected()?.id === doc.id"
              (click)="select(doc)" [disabled]="busy()">
              {{doc.filename}}
            </button>
          }

          @if (!documents().length) {
            <p class="muted">Your uploaded documents will appear here.</p>
          }
        </aside>

        <section class="panel chat">
          <h2>Document Assistant</h2>
          <p class="muted">
            {{selected()?.filename || 'Select or upload a document'}}
          </p>

          @if (error()) {
            <div class="error">{{error()}}</div>
          }

          <div class="messages">
            @if (!history().length) {
              <div class="empty">
                <h3>What would you like to know?</h3>
                <p>Ask about key concepts, summaries or specific information in your document.</p>
              </div>
            }

            @for (item of history(); track item.id) {
              <div class="question">{{item.question}}</div>
              <div class="answer">
                <strong>QueryDocs AI</strong>
                <p>{{item.answer}}</p>
                <details>
                  <summary>View retrieved sources</summary>
                  <p class="sources">{{item.sources}}</p>
                </details>
              </div>
            }

            @if (busy()) {
              <div class="loading">Processing your request...</div>
            }
          </div>

          <form (ngSubmit)="ask()">
            <input name="question" [(ngModel)]="question"
              placeholder="Ask a question about your document..."
              [disabled]="busy() || !selected()">
            <button type="submit"
              [disabled]="busy() || !selected() || !question.trim()">
              Ask AI
            </button>
          </form>
        </section>
      </div>

      <footer>Angular - Spring Boot - PostgreSQL - LangChain4j - RAG</footer>
    </main>
  `
})
class App implements OnInit {
  documents = signal<any[]>([]);
  selected = signal<any>(null);
  history = signal<any[]>([]);
  busy = signal(false);
  error = signal('');
  question = '';

  async ngOnInit() {
    try {
      await this.load();
    } catch {
      this.error.set('Unable to connect to backend.');
    }
  }

  async request(url: string, options?: RequestInit) {
    const response = await fetch(url, options);
    if (!response.ok) throw new Error('Request failed: '+response.status);
    return response.json();
  }

  async load() {
    this.documents.set(await this.request('/api/documents'));
  }

  async upload(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (file.size > 5242880) {
      this.error.set('Maximum file size is 5 MB.');
      input.value = '';
      return;
    }

    this.busy.set(true);
    this.error.set('');

    try {
      const data = new FormData();
      data.append('file', file);

      const doc = await this.request('/api/documents', {
        method: 'POST', body: data
      });

      await this.load();
      await this.select(doc);

    } catch {
      this.error.set('Upload failed. Use a readable PDF or TXT document.');
    } finally {
      this.busy.set(false);
      input.value = '';
    }
  }

  async select(doc: any) {
    this.selected.set(doc);
    this.history.set([]);
    this.error.set('');

    try {
      this.history.set(await this.request(
        '/api/documents/'+doc.id+'/history'));
    } catch {
      this.error.set('Unable to load conversation.');
    }
  }

  async ask() {
    const question = this.question.trim();
    const doc = this.selected();

    if (!question || !doc || this.busy()) return;

    this.busy.set(true);
    this.error.set('');

    try {
      const result = await this.request(
        '/api/documents/'+doc.id+'/ask', {
          method: 'POST',
          headers: {'Content-Type':'application/json'},
          body: JSON.stringify({question})
        });

      this.history.update(items => [...items,result]);
      this.question = '';

    } catch {
      this.error.set('Unable to answer. Please try again.');
    } finally {
      this.busy.set(false);
    }
  }
}

bootstrapApplication(App);
