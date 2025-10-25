import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  ngOnInit() {
    console.log('App initialized, ng oninit is working');

    const savedData = localStorage.getItem('submittedData');
    if (savedData) {
      this.submittedData = JSON.parse(savedData);
    }
  }

  submittedData: any = null;

  formData = {
    name: '',
    email: '',
    password: '',
    gender: '',
    country: '',
    agreement: false
  };

  onSubmit(form: NgForm){
if(form.valid){
  console.log('Form Submitted!', form.value);

  this.submittedData = { ...form.value };

  localStorage.setItem('submittedData', JSON.stringify(this.submittedData));
}
  }
  
}
