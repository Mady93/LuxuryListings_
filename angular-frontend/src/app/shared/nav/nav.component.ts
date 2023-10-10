import { Component, OnInit } from '@angular/core';
import { faAdd, faHome, faNewspaper, faSearch } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss']
})
export class NavComponent implements OnInit {

  iconaHome = faHome;
  iconaEmployee = faNewspaper;
  iconaInsert = faAdd;
  //button = faPlateWheat;
  collapse = faSearch;

  constructor() { }

  ngOnInit() {
  }

}
