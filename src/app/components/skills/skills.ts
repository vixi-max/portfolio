import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './skills.html',
  styleUrls: ['./skills.scss']
})
export class Skills {
  // Particules pour l'effet quantique
  particles: any[] = [];
  
  // Catégories de compétences
  skillCategories = [
    {
      name: 'Développement Frontend',
      icon: '💻',
      skills: [
        { name: 'Angular', level: 90, color: '#dd0031' },
        { name: 'React', level: 85, color: '#61dafb' },
        { name: 'TypeScript', level: 88, color: '#3178c6' },
        { name: 'JavaScript', level: 92, color: '#f7df1e' },
        { name: 'HTML/CSS', level: 95, color: '#e34f26' }
      ]
    },
    {
      name: 'Design & UX',
      icon: '🎨',
      skills: [
        { name: 'UI Design', level: 85, color: '#ff6b6b' },
        { name: 'UX Research', level: 80, color: '#4ecdc4' },
        { name: 'Figma', level: 88, color: '#f24e1e' },
        { name: 'Adobe XD', level: 75, color: '#ff61f6' },
        { name: 'Prototyping', level: 82, color: '#7b68ee' }
      ]
    },
    {
      name: 'Backend & DevOps',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 78, color: '#339933' },
        { name: 'Python', level: 75, color: '#3776ab' },
        { name: 'MongoDB', level: 72, color: '#47a248' },
        { name: 'Docker', level: 68, color: '#2496ed' },
        { name: 'Git', level: 90, color: '#f05032' }
      ]
    }
  ];

  // Compétences principales en vedette
  featuredSkills = [
    { name: 'Angular', level: 90, years: 3, projects: 12 },
    { name: 'UI/UX Design', level: 88, years: 4, projects: 15 },
    { name: 'TypeScript', level: 87, years: 3, projects: 10 },
    { name: 'Responsive Design', level: 93, years: 4, projects: 20 }
  ];

  // Statistiques
  stats = [
    { number: 25, label: 'Projets Complétés', icon: '🚀' },
    { number: 3, label: 'Années d\'Expérience', icon: '⏳' },
    { number: 15, label: 'Technologies Maîtrisées', icon: '💡' },
    { number: 12, label: 'Clients Satisfaits', icon: '😊' }
  ];

  constructor() {
    this.generateParticles(20);
  }

  // Génération des particules quantiques
  generateParticles(count: number): void {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        size: Math.random() * 4 + 1,
        top: Math.random() * 100,
        left: Math.random() * 100,
        animationDelay: Math.random() * 8,
        duration: Math.random() * 10 + 10
      });
    }
  }

  // Obtenir la largeur de la barre de progression
  getProgressWidth(level: number): string {
    return `${level}%`;
  }

  // Animation d'entrée pour les éléments
  getAnimationDelay(index: number): string {
    return `${index * 0.1}s`;
  }
}