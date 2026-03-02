import { Component } from "@angular/core";

import { First } from "./first/first";
import { Second } from "./first/second";
import { AttributeComponent } from "./attribute-component/attribute-component";
import { ClassComponent } from "./class-component/class-component";
import { StyleComponent } from "./style-component/style-component";
import { Newcomponent } from "./newcomponent/newcomponent";

@Component({
    selector:'app-root',
    templateUrl:'./app.html',
    styleUrl:'./app.css',
    imports:[Newcomponent]

})

export class App{

}