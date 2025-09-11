import { Component, OnInit } from '@angular/core';
import { CharacterdataService } from "../characterdata.service";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-httpclient',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './httpclient.component.html',
  styleUrl: './httpclient.component.css'
})
export class HttpclientComponent implements OnInit {
  characters: any[] = [];

  constructor(private characterData: CharacterdataService) {}

  ngOnInit(): void {
    this.characterData.getData().subscribe(data => {
      this.characters = data.results;
    });
  }
}
