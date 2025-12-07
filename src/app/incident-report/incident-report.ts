import { Component,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc,
updateDoc } from
'@angular/fire/firestore';
import { CommonModule } from '@angular/common';
@Component({
standalone: true,
selector: 'app-incident-report',
imports: [FormsModule, CommonModule],
templateUrl: './incident-report.html',
styleUrl: './incident-report.css',
})

export class IncidentReport {
date = signal<string>(new Date().toISOString().slice(0, 10));
location = signal('');
incidentType = signal('');
damageLevel = signal('');
remarks = signal('');
records: any[] = [];
constructor(private firestore: Firestore) {
const disaster_incidents = collection(this.firestore,
'incident_reports');
collectionData(disaster_incidents, { idField: 'id' })
.subscribe((data) => {
this.records = data;
});
}
async addRecord() {
const dateNow = this.date();
const loc = this.location();
const type = this.incidentType();
const level = this.damageLevel();
const rem = this.remarks();
if (!loc) {
console.warn('addRecord cancelled: patientName is required');
return;
}
const disaster_incidents = collection(this.firestore,
'incedent_reports');
try {
const res = await addDoc(disaster_incidents, {
location: loc,
incidentType: type,
damageLevel: level,
remarks: rem,
date: dateNow,
});
console.log('Record added', res.id);
const newRec = {

location: loc,
incidentType: type,
damageLevel: level,
remarks: rem,
date: dateNow,
};
this.records = [newRec, ...this.records];
this.location.set('');
this.incidentType.set('');
this.damageLevel.set('');
this.remarks.set('');
this.date.set(new Date().toISOString().slice(0, 10));
} catch (err) {
console.error('Failed to add record', err);
}
}
updateRecord(id: string, newLoc: string, newType: string, newLevel:
string, newRemark: string, newDate: Date) {
const reportDoc = doc(this.firestore, `incident_reports/${id}`);
updateDoc(reportDoc, { location: newLoc, incidentType: newType,
damageLevel: newLevel, remarks: newRemark, date: newDate });}
async deleteRecord(id: string) {
if (!id) return;
const recordDoc = doc(this.firestore, `incident_reports/${id}`);
await deleteDoc(recordDoc);
}
async updateRecords(cases: any) {
if (!cases?.id) return;
const reportDoc = doc(this.firestore, `incident_reports/${cases.id}`);
const payload: any = {
location: cases.location,
incidentType: cases.incidentType,
damageLevel: cases.damageLevel,
remarks: cases.remarks,
date: cases.date,
};
await updateDoc(reportDoc, payload);

}
}