import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './navbar.html',
    styleUrls: ['./navbar.scss'],
})
export class NavbarComponent {
    asEl(target: EventTarget | null): HTMLElement {
        return target as HTMLElement;
    }

    onNavLeave(event: MouseEvent) {
        const el = event.target as HTMLElement;
        if (!el.classList.contains('nav-active')) {
            el.style.color = '#9CA3AF';
            el.style.background = 'transparent';
        }
    }
}