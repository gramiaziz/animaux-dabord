import { Component } from '@angular/core'
import { Title, Meta } from '@angular/platform-browser'

@Component({
  selector: 'app-home',
  templateUrl: 'home.component.html',
  styleUrls: ['home.component.css'],
})
export class Home {
  rawc8lv: string = ' '
  rawzyjl: string = ' '
  raw4n2b: string = ' '
  rawbhuh: string = ' '
  constructor(private title: Title, private meta: Meta) {
    this.title.setTitle('Animaux dAbord')
    this.meta.addTags([
      {
        property: 'og:title',
        content: 'Animaux dAbord',
      },
    ])
  }
}
