import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './about.html',
  styleUrls: ['./about.scss']
})
export class About implements OnInit {
  particles: any[] = [];
  orbits: any[] = [];
  skills: string[] = [
    'Design Quantique',
    'Développement Frontend',
    'Développement Backend',
    'Animation Creative',
    'Expérience Utilisateur'
  ];
  stats: any[] = [
    { value: 5, label: 'Projets Innovants' },
    { value: 3, label: 'Années Expérience' },
    { value: 6, label: 'Technologies Maîtrisées' }
  ];
  textVisible: boolean = false;
  isHovered: boolean = false;

  ngOnInit(): void {
    this.generateParticles(25);
    this.generateOrbits(3);
    
    // Animation d'apparition du texte
    setTimeout(() => {
      this.textVisible = true;
    }, 500);
  }

  generateParticles(count: number): void {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        size: Math.random() * 5 + 2,
        top: Math.random() * 100,
        left: Math.random() * 100,
        animationDelay: Math.random() * 10
      });
    }
  }

generateOrbits(count: number): void {
  const sizes = [60, 90, 120]; // tailles personnalisées
  this.orbits = sizes.map(size => ({ size }));
}



  getSkillLevel(skill: string): number {
    const levels: { [key: string]: number } = {
      'Design Quantique': 70,
      'Développement Frontend': 85,
      'Développement Backend': 88,
      'Animation Creative': 82,
      'Expérience Utilisateur': 87

    };
    return levels[skill] || 75;
  }

  @HostListener('mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    this.isHovered = true;
    
    const overlay = document.querySelector('.quantum-overlay') as HTMLElement;
    if (overlay) {
      overlay.style.setProperty('--x', `${event.clientX}px`);
      overlay.style.setProperty('--y', `${event.clientY}px`);
    }
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.isHovered = false;
  }
}