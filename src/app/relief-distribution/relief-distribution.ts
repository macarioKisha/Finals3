import { Component,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc,
updateDoc } from
'@angular/fire/firestore';
import { CommonModule } from '@angular/common';
@Component({
selector: 'app-relief-distribution',
imports: [FormsModule, CommonModule],
templateUrl: './relief-distribution.html',
styleUrl: './relief-distribution.css',
})
export class ReliefDistribution {
barangay = signal('');
capacity = signal<number | null>(null);
currentPopulation = signal<number | null>(null);

centerName = signal('');
status = signal('');
records: any[] = [];
constructor(private firestore: Firestore) {
const disaster_incidents = collection(this.firestore,
'evacuation_centers');
collectionData(disaster_incidents, { idField: 'id' })
.subscribe((data) => {
this.records = data;
});
}
async addRecord() {
const bar = this.barangay();
const name = this.centerName();
const cap = this.capacity();
const pop = this.currentPopulation();
const stat = this.status();
if (!bar) {
console.warn('addRecord cancelled: patientName is required');
return;
}
const disaster_incidents = collection(this.firestore,
'evacuation_centers');
try {
const res = await addDoc(disaster_incidents, {
barangay: bar,
centerName: name,
capacity: cap,
currentPopulation: pop,
status: stat,
});
console.log('Record added', res.id);
const newRec = {
barangay: bar,
centerName: name,
capacity: cap,
currentPopulation: pop,

status: stat,
};
this.records = [newRec, ...this.records];
this.barangay.set('');
this.centerName.set('');
this.capacity.set(null);
this.currentPopulation.set(null);
this.status.set('');
} catch (err) {
console.error('Failed to add record', err);
}
}
updateRecord(id: string, newBar: string, newName: string, newCap:
string, newPop: string, newStatus: string) {
const reportDoc = doc(this.firestore, `evacuation_centers/${id}`);
updateDoc(reportDoc, { barangay: newBar, centerName:newName,
capacity:newCap, currentPopulation:newPop,status:newStatus});}
async deleteRecord(id: string) {
if (!id) return;
const recordDoc = doc(this.firestore, `evacuation_centers/${id}`);
await deleteDoc(recordDoc);
}
async updateRecords(cases: any) {
if (!cases?.id) return;
const reportDoc = doc(this.firestore, `evacuation_centers/${cases.id}`);
const payload: any = {
barangay: cases.barangay,
numberOfFamilies: cases.numberOfFamilies,
reliefItems: cases.reliefItems,
distributedBy: cases.distributedBy,
date: cases.date,
};
await updateDoc(reportDoc, payload);
}
}