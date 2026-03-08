import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { matchPassword, validateName } from '../../../core/reactive-form-customvalidator';


@Component({
  selector: 'app-reactive-form',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './reactive-form.html',
  styleUrl: './reactive-form.css',
})
export class ReactiveForm implements OnInit {



  f!: FormGroup;
  fb = inject(FormBuilder);


  ngOnInit(): void {
      this.f=this.fb.group({
        name:[,[Validators.required,validateName()]],
        password:[,[]],
        conformPassword:['',[]]
      },{
        validators:matchPassword()
      })
  }


  submitForm(){
      console.log(this.f);
      console.log(this.f.get('name')?.value);
      
      
  }


}
