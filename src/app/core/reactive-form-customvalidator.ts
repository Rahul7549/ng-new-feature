import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export function validateName():ValidatorFn{
    return (controls:AbstractControl):ValidationErrors|null=>{

        let value=controls.value;
        // console.log("validation name value",value);
        if(!value) return null
        return value.length<=5? {nameMinLength:true}:null;
    }
}


export function matchPassword():ValidatorFn{
        return (controls:AbstractControl):ValidationErrors|null=>{

            let password=controls.get('password')?.value;
            let conformPassword=controls.get('conformPassword')?.value;

            

            return password!=conformPassword?{passMissMatch:true}:null;
        }
}