# 📚 Angular Template-Driven Forms - Complete Learning Guide

**Date:** October 25, 2025  
**Topic:** Template-Driven Forms in Angular 19+

---

## 🎯 Table of Contents
1. [What is a Template-Driven Form?](#what-is-a-template-driven-form)
2. [Key Angular Directives](#key-angular-directives)
3. [Template Reference Variables](#template-reference-variables)
4. [CSS Wildcards & Selectors](#css-wildcards--selectors)
5. [Complete Code Breakdown](#complete-code-breakdown)
6. [Common Patterns](#common-patterns)
7. [Best Practices](#best-practices)

---

## 📖 What is a Template-Driven Form?

Template-driven forms use Angular directives in the HTML template to create and manage forms. They are:
- Easy to use for simple forms
- Declared in the template (HTML)
- Use two-way data binding with `[(ngModel)]`
- Automatically track form state and validation

**Key Concept:** The form logic lives in the template, not the component.

---

## 🔧 Key Angular Directives

### 1. **FormsModule**
```typescript
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule, CommonModule],
  // ...
})
```
**What it does:** Enables template-driven forms in your component.

---

### 2. **ngForm**
```html
<form #userForm="ngForm" (ngSubmit)="onSubmit(userForm)">
```
**What it does:**
- Automatically created on every `<form>` element
- Tracks all form controls
- Provides validation state
- Groups all form data together

**Properties:**
- `userForm.valid` - Is the entire form valid?
- `userForm.invalid` - Is the form invalid?
- `userForm.pristine` - Has the form NOT been changed?
- `userForm.dirty` - Has the form been changed?
- `userForm.touched` - Has any field been clicked/focused?
- `userForm.value` - Object with all form values

**Methods:**
- `userForm.reset()` - Reset form to initial state
- `userForm.resetForm()` - Reset with custom values

---

### 3. **ngModel**
```html
<input [(ngModel)]="formData.name" name="name">
```

**Three Ways to Use ngModel:**

#### a) **Two-Way Binding** (Most Common)
```html
[(ngModel)]="formData.name"
```
- Updates component when user types
- Updates input when component changes

#### b) **One-Way Binding** (Component → View)
```html
[ngModel]="formData.name"
```
- Only shows component value
- Doesn't update component when user types

#### c) **Event Binding** (View → Component)
```html
(ngModelChange)="formData.name = $event"
```
- Only updates component
- Doesn't show initial value

---

### 4. **Template Reference Variable for Forms**
```html
<form #userForm="ngForm">
```
**Syntax Breakdown:**
- `#userForm` - The variable name (can be anything)
- `="ngForm"` - Links to Angular's NgForm directive

**Where Used:**
```html
<!-- 1. Pass to submit handler -->
<form #userForm="ngForm" (ngSubmit)="onSubmit(userForm)">

<!-- 2. Disable button if form invalid -->
<button [disabled]="userForm.invalid">Submit</button>

<!-- 3. Reset form -->
<button (click)="userForm.reset()">Reset</button>

<!-- 4. Display form status -->
<p>Valid: {{ userForm.valid }}</p>
```

---

### 5. **Template Reference Variable for Inputs**
```html
<input #email="ngModel" name="email">
```
**Syntax Breakdown:**
- `#email` - The variable name (matches field purpose)
- `="ngModel"` - Links to Angular's NgModel directive

**What You Can Access:**
```typescript
email.valid       // Is this field valid?
email.invalid     // Is this field invalid?
email.pristine    // Has field NOT been changed?
email.dirty       // Has field been changed?
email.touched     // Has field been clicked/focused?
email.untouched   // Has field NOT been touched?
email.errors      // Validation errors object
email.value       // Current field value
```

**Where Used:**
```html
<!-- 1. Conditional CSS class -->
<input #email="ngModel" [class.invalid]="email.invalid && email.touched">

<!-- 2. Show error messages -->
@if (email.invalid && email.touched) {
  <div class="error-message">
    @if (email.errors?.['required']) {
      <small>Email is required</small>
    }
  </div>
}
```

---

## 🏷️ Template Reference Variables

### **Two Main Types:**

#### 1. **Form Reference** (`#userForm="ngForm"`)
```html
<form #userForm="ngForm">
```
- Accesses the **entire form**
- Tracks **all fields** together
- Used for form-level operations

#### 2. **Field Reference** (`#email="ngModel"`)
```html
<input #email="ngModel">
```
- Accesses a **single field**
- Tracks **individual field** state
- Used for field-level validation

---

## 🎨 CSS Wildcards & Selectors

### **Universal Selector (`*`)**
```css
/* Select ALL elements */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Select all children of container */
.container * {
  color: blue;
}

/* Select all direct children */
.parent > * {
  margin-bottom: 10px;
}
```

### **Attribute Wildcards**
```css
/* Starts with */
[class^="btn-"] {
  padding: 10px;
}

/* Ends with */
[class$="-primary"] {
  background-color: blue;
}

/* Contains */
[class*="card"] {
  border: 1px solid #ccc;
}
```

### **Pseudo-class Selectors**
```css
/* Every nth element */
li:nth-child(2n) {
  background-color: #f0f0f0;
}

/* Hover state */
button:hover {
  background-color: darkblue;
}

/* Disabled state */
button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
```

---

## 📋 Complete Code Breakdown

### **Component TypeScript (app.ts)**

```typescript
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Store submitted data
  submittedData: any = null;

  // Form data with initial values
  formData = {
    name: '',
    email: '',
    password: '',
    gender: '',
    country: '',
    agreement: false
  };

  // Initialize component
  ngOnInit() {
    console.log('App initialized');
    
    // Load saved data from localStorage
    const savedData = localStorage.getItem('userFormData');
    if (savedData) {
      this.formData = JSON.parse(savedData);
    }
  }

  // Handle form submission
  onSubmit(form: NgForm) {
    if (form.valid) {
      console.log('Form Submitted!', form.value);
      
      // Store submitted data
      this.submittedData = { ...form.value };
      
      // Save to localStorage
      localStorage.setItem('userFormData', JSON.stringify(form.value));
      
      alert('Form submitted successfully! ✅');
    } else {
      alert('Please fill all required fields correctly! ❌');
    }
  }
}
```

---

### **Template HTML (app.html)**

#### **Text Input Field**
```html
<div class="form-group">
  <label for="name">Full Name: <span class="required">*</span></label>
  <input 
    type="text"                              <!-- HTML input type -->
    id="name"                                <!-- Links to label -->
    name="name"                              <!-- REQUIRED for ngModel -->
    [(ngModel)]="formData.name"              <!-- Two-way binding -->
    required                                 <!-- Validation: required -->
    minlength="3"                           <!-- Validation: min length -->
    #name="ngModel"                         <!-- Template reference -->
    placeholder="Enter your full name"      <!-- Hint text -->
    class="form-control"                    <!-- Static CSS class -->
    [class.invalid]="name.invalid && name.touched">  <!-- Dynamic class -->
  
  <!-- Error Messages -->
  @if (name.invalid && name.touched) {
    <div class="error-message">
      @if (name.errors?.['required']) {
        <small>Full name is required</small>
      }
      @if (name.errors?.['minlength']) {
        <small>Name must be at least 3 characters</small>
      }
    </div>
  }
</div>
```

**Key Points:**
- `name="name"` is **REQUIRED** - ngModel won't work without it
- `#name="ngModel"` creates a variable to check validation
- `[class.invalid]="..."` adds CSS class conditionally
- `@if` is Angular 17+ syntax (replaces `*ngIf`)

---

#### **Email Input Field**
```html
<div class="form-group">
  <label for="email">Email: <span class="required">*</span></label>
  <input 
    type="email"                             <!-- HTML5 email type -->
    id="email" 
    name="email"
    [(ngModel)]="formData.email"
    required
    email                                    <!-- Angular email validator -->
    #email="ngModel"
    placeholder="Enter your email"
    class="form-control"
    [class.invalid]="email.invalid && email.touched">
  
  @if (email.invalid && email.touched) {
    <div class="error-message">
      @if (email.errors?.['required']) {
        <small>Email is required</small>
      }
      @if (email.errors?.['email']) {
        <small>Please enter a valid email</small>
      }
    </div>
  }
</div>
```

**Key Points:**
- `type="email"` provides browser validation
- `email` directive provides Angular validation
- Can check specific errors: `email.errors?.['email']`

---

#### **Radio Buttons**
```html
<div class="form-group">
  <label>Gender: <span class="required">*</span></label>
  <div class="radio-group">
    <label class="radio-label">
      <input 
        type="radio" 
        id="male" 
        name="gender"                        <!-- Same name groups them -->
        value="male"                         <!-- Value when selected -->
        [(ngModel)]="formData.gender"
        required
        #gender="ngModel">
      <span>Male</span>
    </label>

    <label class="radio-label">
      <input 
        type="radio" 
        id="female" 
        name="gender"                        <!-- Same name! -->
        value="female"
        [(ngModel)]="formData.gender"
        required>
      <span>Female</span>
    </label>
  </div>
  
  @if (gender.invalid && gender.touched) {
    <div class="error-message">
      <small>Please select a gender</small>
    </div>
  }
</div>
```

**Key Points:**
- All radio buttons must have the **same name**
- Each has a different **value**
- Only need **one** `#gender="ngModel"` reference
- All bind to the **same** model property

---

#### **Select Dropdown**
```html
<div class="form-group">
  <label for="country">Country: <span class="required">*</span></label>
  <select 
    id="country" 
    name="country"
    [(ngModel)]="formData.country"
    required
    #country="ngModel"
    class="form-control"
    [class.invalid]="country.invalid && country.touched">
    <option value="">Select a country</option>  <!-- Empty value -->
    <option value="usa">USA</option>
    <option value="canada">Canada</option>
    <option value="uk">UK</option>
  </select>
  
  @if (country.invalid && country.touched) {
    <div class="error-message">
      <small>Please select a country</small>
    </div>
  }
</div>
```

**Key Points:**
- First option has `value=""` to make field required
- Selected value goes into `formData.country`

---

#### **Checkbox**
```html
<div class="form-group checkbox-group">
  <label class="checkbox-label">
    <input 
      type="checkbox" 
      id="agreement" 
      name="agreement"
      [(ngModel)]="formData.agreement"       <!-- Boolean value -->
      required
      #agreement="ngModel">
    <span>I agree to terms <span class="required">*</span></span>
  </label>
  
  @if (agreement.invalid && agreement.touched) {
    <div class="error-message">
      <small>You must agree to the terms</small>
    </div>
  }
</div>
```

**Key Points:**
- Checkbox binds to a **boolean** (true/false)
- `required` means it must be checked

---

#### **Submit and Reset Buttons**
```html
<div class="form-actions">
  <button 
    type="submit"                           <!-- Triggers (ngSubmit) -->
    class="btn btn-primary"
    [disabled]="userForm.invalid">          <!-- Disabled if form invalid -->
    Submit
  </button>
  
  <button 
    type="button"                           <!-- Prevent form submission -->
    class="btn btn-secondary"
    (click)="userForm.reset()">             <!-- Reset form -->
    Reset
  </button>
</div>
```

**Key Points:**
- Submit button has `type="submit"`
- Reset button has `type="button"` (prevents submission)
- `[disabled]="userForm.invalid"` uses form reference

---

#### **Display Submitted Data**
```html
@if (submittedData) {
  <div class="submitted-card">
    <h2>✅ Submitted Data</h2>
    <div class="data-row">
      <strong>Full Name:</strong> 
      <span>{{ submittedData.name }}</span>
    </div>
    <div class="data-row">
      <strong>Email:</strong> 
      <span>{{ submittedData.email }}</span>
    </div>
    <div class="data-row">
      <strong>Terms Agreed:</strong> 
      <span>{{ submittedData.agreement ? 'Yes' : 'No' }}</span>
    </div>
  </div>
}
```

**Key Points:**
- `@if` shows card only when data exists
- `{{ }}` is interpolation (display data)
- Ternary operator: `condition ? true : false`

---

## 🎯 Common Patterns

### **Pattern 1: Conditional CSS Classes**
```html
<!-- Single class -->
<input [class.invalid]="email.invalid && email.touched">

<!-- Multiple classes -->
<input 
  [class.invalid]="email.invalid && email.touched"
  [class.valid]="email.valid && email.dirty">

<!-- Alternative syntax -->
<input [ngClass]="{
  'invalid': email.invalid && email.touched,
  'valid': email.valid && email.dirty
}">
```

---

### **Pattern 2: Error Message Display**
```html
<!-- Using @if (Angular 17+) -->
@if (name.invalid && name.touched) {
  <div class="error-message">
    @if (name.errors?.['required']) {
      <small>Name is required</small>
    }
    @if (name.errors?.['minlength']) {
      <small>Name too short</small>
    }
  </div>
}

<!-- Using *ngIf (Older syntax) -->
<div *ngIf="name.invalid && name.touched" class="error-message">
  <small *ngIf="name.errors?.['required']">Name is required</small>
  <small *ngIf="name.errors?.['minlength']">Name too short</small>
</div>
```

---

### **Pattern 3: Two-Way Binding Alternatives**
```html
<!-- Standard two-way binding -->
<input [(ngModel)]="formData.name" name="name">

<!-- Expanded form (same thing) -->
<input 
  [ngModel]="formData.name" 
  (ngModelChange)="formData.name = $event"
  name="name">

<!-- With custom logic -->
<input 
  [ngModel]="formData.name" 
  (ngModelChange)="onNameChange($event)"
  name="name">
```

---

### **Pattern 4: Form Validation States**
```html
<!-- Check if form is ready to submit -->
@if (userForm.valid) {
  <p class="success">✅ Form is ready!</p>
}

<!-- Check if form has errors -->
@if (userForm.invalid && userForm.touched) {
  <p class="error">❌ Please fix errors</p>
}

<!-- Check if form has unsaved changes -->
@if (userForm.dirty) {
  <p class="warning">⚠️ You have unsaved changes</p>
}
```

---

## ✅ Best Practices

### **1. Always Use `name` Attribute**
```html
<!-- ❌ WRONG - ngModel won't work -->
<input [(ngModel)]="formData.email">

<!-- ✅ CORRECT -->
<input [(ngModel)]="formData.email" name="email">
```

---

### **2. Check Both Invalid AND Touched**
```html
<!-- ❌ WRONG - Shows errors immediately on page load -->
@if (email.invalid) {
  <div class="error">Error</div>
}

<!-- ✅ CORRECT - Shows errors only after user interaction -->
@if (email.invalid && email.touched) {
  <div class="error">Error</div>
}
```

---

### **3. Use Specific Error Messages**
```html
<!-- ❌ WRONG - Generic message -->
@if (email.invalid && email.touched) {
  <small>Invalid email</small>
}

<!-- ✅ CORRECT - Specific messages for each error -->
@if (email.invalid && email.touched) {
  @if (email.errors?.['required']) {
    <small>Email is required</small>
  }
  @if (email.errors?.['email']) {
    <small>Please enter a valid email format</small>
  }
}
```

---

### **4. Disable Submit When Form is Invalid**
```html
<!-- ✅ GOOD - Prevents invalid submissions -->
<button type="submit" [disabled]="userForm.invalid">
  Submit
</button>
```

---

### **5. Validate in Component Too**
```typescript
// ✅ Always check validity in component
onSubmit(form: NgForm) {
  if (form.valid) {
    // Process form
    console.log(form.value);
  } else {
    // Show error
    alert('Please fill all required fields');
  }
}
```

---

## 🔄 Form State Flow Diagram

```
Page Loads
    ↓
Form: pristine, untouched, invalid
Fields: pristine, untouched, possibly invalid
    ↓
User clicks a field
    ↓
Field: touched
    ↓
User types something
    ↓
Field: dirty
Form: dirty
    ↓
All fields valid?
    ↓ Yes          ↓ No
Form: valid    Form: invalid
    ↓
Submit button enabled
    ↓
User clicks submit
    ↓
onSubmit(form) executed
    ↓
form.valid === true
    ↓
Process data & save to localStorage
```

---

## 📊 Property Reference Table

### **Form-Level Properties**
| Property | Type | Description |
|----------|------|-------------|
| `userForm.valid` | boolean | True if all fields are valid |
| `userForm.invalid` | boolean | True if any field is invalid |
| `userForm.pristine` | boolean | True if form hasn't been changed |
| `userForm.dirty` | boolean | True if form has been changed |
| `userForm.touched` | boolean | True if any field was clicked |
| `userForm.untouched` | boolean | True if no field was clicked |
| `userForm.value` | object | All form values as object |

### **Field-Level Properties**
| Property | Type | Description |
|----------|------|-------------|
| `email.valid` | boolean | True if field is valid |
| `email.invalid` | boolean | True if field is invalid |
| `email.pristine` | boolean | True if field hasn't been changed |
| `email.dirty` | boolean | True if field has been changed |
| `email.touched` | boolean | True if field was clicked/focused |
| `email.untouched` | boolean | True if field hasn't been touched |
| `email.value` | any | Current field value |
| `email.errors` | object | Validation errors |

---

## 🆕 Angular 17+ vs Older Syntax

| Feature | Angular 17+ (New) | Pre-17 (Old) |
|---------|-------------------|--------------|
| If statement | `@if (condition) { }` | `*ngIf="condition"` |
| For loop | `@for (item of items; track item.id) { }` | `*ngFor="let item of items"` |
| Switch | `@switch (value) { @case (1) { } }` | `*ngSwitch` |
| Imports | `imports: [FormsModule]` | `declarations: []` in NgModule |

---

## 🎓 Key Takeaways

1. **Template Reference Variables** create references to form/field state
   - `#userForm="ngForm"` for entire form
   - `#email="ngModel"` for individual fields

2. **Two-Way Binding** `[(ngModel)]` syncs component ↔ template

3. **Validation States** help show errors at the right time
   - Use `invalid && touched` for error messages
   - Use `valid` to enable submit button

4. **The `name` attribute** is REQUIRED for ngModel to work

5. **Angular 17+ Syntax** uses `@if`, `@for` instead of `*ngIf`, `*ngFor`

6. **localStorage** persists data across page reloads

---

## 🚀 Next Steps

1. ✅ Practice creating different form fields
2. ✅ Experiment with different validators
3. ✅ Try custom validation logic
4. ✅ Learn Reactive Forms (for complex forms)
5. ✅ Add form animations and transitions

---

**Happy Coding! 🎉**
