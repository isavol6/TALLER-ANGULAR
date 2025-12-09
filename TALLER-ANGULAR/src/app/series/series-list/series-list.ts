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
  selectedSerie?: Serie;
  averageSeasons: number = 0;

  constructor(private seriesService: SeriesService) { }

  ngOnInit(): void {
    this.seriesService.getSeries().subscribe((data) => {
      this.series = data;
      
      if (this.series.length > 0) {
        this.selectedSerie = this.series[0];  

        let total = 0;
        for (let s of this.series) {
          total += s.seasons;
        }
        this.averageSeasons = total / this.series.length;
      }
    });
  }
}
