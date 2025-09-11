import { Component } from '@angular/core';
import { CharacterdataService } from "../characterdata.service";

@Component({
  selector: 'app-httpclient',
  standalone: true,
  imports: [],
  templateUrl: './httpclient.component.html',
  styleUrl: './httpclient.component.css'
})
export class HttpclientComponent {

    constructor(private characterData: CharacterdataService) {
      this.characterData.getData();
    }

}
