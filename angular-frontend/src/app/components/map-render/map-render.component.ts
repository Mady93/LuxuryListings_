import { Component, Input, OnInit, SimpleChanges } from '@angular/core';
import { IndirizzoService } from 'src/app/services/services-model/indirizzo.service';

@Component({
  selector: 'app-map-render',
  templateUrl: './map-render.component.html',
  styleUrls: ['./map-render.component.scss']
})
export class MapRenderComponent implements OnInit{

  @Input() lat: Number;
  @Input() lon: Number;
  @Input() zoom: number;
  img: String;


  constructor(private indService: IndirizzoService){}


  ngOnInit(): void {
    this.loadMap();    
  }



  ngOnChanges(changes: SimpleChanges) {
    if (!changes['lat'].isFirstChange()) {
      this.loadMap();
    }
  }


  zoomHanlde(evt)
  {

    let isZooming: boolean = evt.deltaY<0;

    if (isZooming) {
      if (this.zoom<18) this.zoom++;
    }
    else {
      if (this.zoom>10) this.zoom--;
    }

    this.loadMap();
    evt.preventDefault();
  }


  loadMap() {
    if (this.lat!=0 && this.lon!=0 && this.zoom!=0) {
      this.indService.getMap(this.lat, this.lon, this.zoom).subscribe({
        next: (res: any) => {
          this.img = "data:image/png;base64,"+res.img;  
        }
      })
    }
  }


}
