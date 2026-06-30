import { Component, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive],
    templateUrl: './navbar.html',
    styleUrls: ['./navbar.scss'],
})
export class NavbarComponent {
    mobileMenuOpen = false;

    // Fecha o menu mobile automaticamente se a tela for redimensionada para o modo desktop
    @HostListener('window:resize', [])
    onResize() {
        if (window.innerWidth > 720 && this.mobileMenuOpen) {
            this.mobileMenuOpen = false;
        }
    }

    asEl(target: EventTarget | null): HTMLElement {
        return target as HTMLElement;
    }

    toggleMobileMenu() {
        this.mobileMenuOpen = !this.mobileMenuOpen;
    }

    closeMobileMenu() {
        this.mobileMenuOpen = false;
    }

    onNavLeave(event: MouseEvent) {
        const el = event.target as HTMLElement;
        if (!el.classList.contains('nav-active')) {
            el.style.color = '#9CA3AF';
            el.style.background = 'transparent';
        }
    }
}