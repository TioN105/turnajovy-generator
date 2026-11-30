import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonButton,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonRow,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { addOutline, playOutline, trashOutline } from 'ionicons/icons';

import { TournamentService } from '../../services/tournament';

@Component({
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
  imports: [
    IonButton,
    IonCol,
    IonContent,
    IonGrid,
    IonHeader,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonRow,
    IonTitle,
    IonToolbar,
    CommonModule,
  ],
})
export class AccountPage {
  private tournamentService = inject(TournamentService);
  private router = inject(Router);

  public newPlayerName = '';
  public players: string[] = [...this.tournamentService.players()];

  constructor() {
    addIcons({ addOutline, trashOutline, playOutline });
  }

  public onNameInput(event: Event): void {
    const customEvent = event as CustomEvent<{ value?: string | null }>;
    this.newPlayerName = customEvent.detail?.value ?? '';
  }

  public addPlayer(): void {
    const trimmed = this.newPlayerName.trim();
    if (!trimmed) {
      return;
    }

    this.players.push(trimmed);
    this.newPlayerName = '';
  }

  public removePlayer(index: number): void {
    this.players.splice(index, 1);
  }

  public startTournament(): void {
    if (this.players.length < 2) {
      return;
    }

    this.tournamentService.generateTournament(this.players);
    void this.router.navigateByUrl('/tabs/matches');
  }
}
