import { Component } from '@angular/core';
interface Person{
  name:string,
  age:number,
  isMarried:boolean,
  hobbies:string[]

}
@Component({
  selector: 'app-newcomponent',
  imports: [],
  templateUrl: './newcomponent.html',
  styleUrl: './newcomponent.css',
})
export class Newcomponent {
name:string="hemanshu";
age:number=24;
hobbies:string[]=["playing with mark","dreaming the mark"]

person:Person={
  name:"harsha",
  age:24,
  isMarried:false,
  hobbies:["playing","reading"]
}

  PrintName(){
    return "sanket";
  }

}
