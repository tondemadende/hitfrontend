import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Chart, registerables } from 'chart.js';
import { MainService } from '../../../service/main.service';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements AfterViewInit  {
  items: any = [1,2,3,4,6,76,8,8,4,3,3,6,7,8,9,9,9,2];

  chart: any = [];
  chart2: any = [];
  chart3: any = [];
  requests: any;
  monthCount: any;
   c: number[][] = [];
  filledData: number[][] = [];
  counts: number[] = [];
  count_all:any;
  count_pending: any;
  count_paid: any;


  constructor(private mainService: MainService){
    
  }

  ngOnInit(): void {
  //  this.getfewRequests();
  //  this.getMonthCount();
  //  this.getStatistics()
    
    
  }

 ngAfterViewInit(): void {
      this.chart = new Chart('MyChart', {
        type: 'bar',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          datasets: [
            {
              label: '# of visitors for the year',
              // data: this.counts,
              data: [1,2,3,4,5,6,7,8,9,10,11,12],
              borderWidth: 1,
            },
          ],
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
            },
          },
           responsive: true,
          maintainAspectRatio: false
        },
      });

      this.chart2 = new Chart('MyChart2', {
        type: 'pie',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          datasets: [
            {
              label: '# of check ins for the year',
              // data: this.counts,
              data: [1,2,3,4,5,6,7,8,9,10,11,12],
              borderWidth: 1,
            },
          ],
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
            },
          },
          responsive: true,
          maintainAspectRatio: false
        },
      });

      this.chart3 = new Chart('MyChart3', {
        type: 'line',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          datasets: [
            {
              label: '# of check outs for the year',
              // data: this.counts,
              data: [1,2,3,4,5,6,7,8,9,10,11,12],
              borderWidth: 1,
            },
          ],
        },
        options: {
          scales: {
            y: {
              beginAtZero: true,
            },
          },
          responsive: true,
          maintainAspectRatio: false
        },
      });

      
  }

    getAllVisitors(){
      this.mainService.getAllVisitors().subscribe((res:any)=>{
        this.requests = res;
      })
  }



}
