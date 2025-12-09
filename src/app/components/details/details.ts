import { Component, inject, OnInit } from '@angular/core';
import { Musicdata } from '../../services/musicdata';
import { MusicObj } from '../../dataforms';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-details',
  imports: [],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details implements OnInit{


  private musicservice = inject(Musicdata);
  private route = inject(ActivatedRoute)
  music !:MusicObj

  ngOnInit() {

    const id =Number(this.route.snapshot.paramMap.get('id')) 

    this.musicservice.getMusicById(id).subscribe(data =>{
      this.music =data
    })

  }

}
