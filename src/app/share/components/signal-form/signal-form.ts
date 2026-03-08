import { Component, signal } from '@angular/core';
// import { FormsModule } from '@angular/forms';
import { form, FormField, minLength, required, validate ,} from '@angular/forms/signals';


interface formDetail {
  name: string,
  password: string,
  conformPassword: string
}


@Component({
  selector: 'app-signal-form',
  imports: [FormField],
  templateUrl: './signal-form.html',
  styleUrl: './signal-form.css',
})
export class SignalForm {


  fromModel = signal<formDetail>({
    name: '',
    password: '',
    conformPassword: ''
  })


  f = form(this.fromModel, (schemePath) => {
    required(schemePath.name, { message: 'Name is required' });
    minLength(schemePath.name, 5, { message: 'name should be minimum 5 char' });
    required(schemePath.password, { message: 'Password is required' });
    required(schemePath.conformPassword, { message: 'ConformPassword is required' });

    // validate(schemePath.conformPassword,(value,ctx)=>{
    //   if(value!=ctx.value.password){
    //     return {message:'Password mismatched'};
    //   }
    //   return null
    // })

    validate(schemePath.conformPassword, ({ value, valueOf }) => {
      if (value() !== valueOf(schemePath.password)) {
        return {
          kind: 'passwordMismatch',
          message: 'Passwords do not match'
        };
      }
      return null; // No error
    });

  });


  submitForm(event: Event) {
    event.preventDefault()
    console.log("this.f ", this.f.conformPassword().errors());
    console.log("this.fromModel ", this.fromModel())

  }




}

