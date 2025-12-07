import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet, RouterLink, RouterLinkActive } from
'@angular/router';
import { EvacuationCenter } from "./evacuation-center/evacuation-center";
import { IncidentReport } from "./incident-report/incident-report";
import { ReliefDistribution } from
"./relief-distribution/relief-distribution";
@Component({
selector: 'app-root',
imports: [FormsModule, RouterOutlet, RouterLink, RouterLinkActive,
EvacuationCenter, IncidentReport, ReliefDistribution],
templateUrl: './app.html',
styleUrl: './app.css'
})
export class App {
protected readonly title = signal('labact3');
}