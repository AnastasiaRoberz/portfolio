import { Component, inject } from '@angular/core';
import { Reference } from '../../../interfaces/reference';
import { TranslatePipe } from '@ngx-translate/core';
import { ResponsiveService } from '../../../services/responsive.service';

@Component({
    imports: [TranslatePipe],
    selector: 'app-references',
    styleUrl: './references.scss',
    templateUrl: './references.html',
})
export class References {
    responsive = inject(ResponsiveService);
    currentId = 0;

    references: Reference[] = [
        {
            name: 'Anika Mayer',
            role: 'references.anika.role',
            text: 'references.anika.text',
            img: 'anika.png',
            scale: 1.2,
        },
        {
            name: 'Wanja Müller',
            role: 'references.wanja.role',
            text: 'references.wanja.text',
            img: 'wanja.jpg',
        },
        {
            name: 'Hermann Ejrich',
            role: 'references.hermann.role',
            text: 'references.hermann.text',
        },
    ];

    prev(): void {
        this.currentId -= 1;
    }

    next(): void {
        this.currentId += 1;
    }

    goTo(index: number): void {
        this.currentId = index;
    }
}
