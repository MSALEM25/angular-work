import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule, HttpHandler } from '@angular/common/http';

@Component({
  selector: 'app-client',
  imports: [],
  templateUrl: './client.html',
  styleUrls: ['./client.css'],
  providers: [HttpClient]
})
export class ClientComponent implements OnInit {

  private http = inject(HttpClient);

  private readonly url =
    'https://www.omdbapi.com/?i=tt3896198&apikey=8f8f8a41';

  ngOnInit(): void {
    this.http.get(this.url).subscribe({
      next: (result) => {
        console.log(result);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }
}
