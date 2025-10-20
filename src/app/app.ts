import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule,
      MatCardModule,
      MatFormFieldModule,
      MatInputModule,
      MatButtonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'Math Addition Game';
  num1!: number;
  num2!: number;
  correctCount = 0;
  incorrectCount = 0;

  form: FormGroup = new FormGroup({
    answer: new FormControl<number | null>(null, [Validators.required]),
  });

  ngOnInit() {
    this.generateQuestion();
  }

  generateQuestion() {
    this.num1 = Math.floor(Math.random() * 10);
    this.num2 = Math.floor(Math.random() * 10);
    // reset but keep the control pristine
    this.form.reset();
  }

  get totalAttempts() {
    return this.correctCount + this.incorrectCount;
  }

  get accuracy() {
    const attempts = this.totalAttempts;
    if (attempts === 0) return 0;
    return Math.round((this.correctCount / attempts) * 100);
  }

  checkAnswer() {
    if (this.form.invalid) return;

    const raw = this.form.value.answer;
    const userAnswer = Number(raw);
    const correctAnswer = this.num1 + this.num2;

    if (userAnswer === correctAnswer) {
      this.correctCount++;
    } else {
      this.incorrectCount++;
    }

    this.generateQuestion();
  }

  onEnter(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.checkAnswer();
    }
  }
  // protected readonly title = signal('math-addition-game');
}
