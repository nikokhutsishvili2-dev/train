import { Component, inject, Input } from '@angular/core';
import { MusicObj } from '../../dataforms';
import { Musicdata } from '../../services/musicdata';
import { tap } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {

  @Input() musicData!: MusicObj
  @Input() isInAll: boolean = false


  constructor(private router:Router){}

  goToDetails(id:number){
    this.router.navigate(['details', id])
  }

  private musicservice = inject(Musicdata);

  addToFav(musicData: MusicObj) {
    this.musicservice.sendToFav(musicData)
    .pipe(
      tap(response => console.log('sended data' + response))
    )
    .subscribe({
      next: (response) => { alert(response) },
      error: (err) => { alert(err) }

    })
  }

  deleteMusic(id:number){
    this.musicservice.delMusic(id)
    .subscribe({
        next:() => {alert('deleted')},
        error:(err) => {alert(err)}
    })
  }

}
