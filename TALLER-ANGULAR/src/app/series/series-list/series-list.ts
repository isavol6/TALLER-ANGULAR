import { Component, OnInit } from '@angular/core';
import { Serie } from '../serie.model';
import { SeriesService } from '../series-service';

@Component({
  selector: 'app-series-list',
  templateUrl: './series-list.html',
  standalone: false,
  styleUrls: ['./series-list.css']
})
export class SeriesListComponent implements OnInit {

  series: Serie[] = [];

  constructor(private seriesService: SeriesService) { }

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe((data) => {
      this.series = data;
    });
  }
}
