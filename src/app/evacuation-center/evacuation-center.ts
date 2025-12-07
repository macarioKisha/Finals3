import { Component,signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc,
updateDoc } from
'@angular/fire/firestore';
import { CommonModule } from '@angular/common';
@Component({
selector: 'app-evacuation-center',
imports: [FormsModule, CommonModule],
templateUrl: './evacuation-center.html',
styleUrl: './evacuation-center.css',
})
export class EvacuationCenter {
date = signal<string>(new Date().toISOString().slice(0, 10));
barangay = signal('');
numberOfFamilies = signal<number | null>(null);
reliefItems = signal('');
distributedBy = signal('');
records: any[] = [];
constructor(private firestore: Firestore) {

const disaster_incidents = collection(this.firestore,
'relief_distribution');
collectionData(disaster_incidents, { idField: 'id' })
.subscribe((data) => {
this.records = data;
});
}
async addRecord() {
const dateNow = this.date();
const bar = this.barangay();
const num = this.numberOfFamilies();
const item = this.reliefItems();
const dist = this.distributedBy();
if (!bar) {
console.warn('addRecord cancelled: patientName is required');
return;
}
const disaster_incidents = collection(this.firestore,
'relief_distribution');
try {
const res = await addDoc(disaster_incidents, {
barangay: bar,
numberOfFamilies: num,
reliefItems: item,
distributedBy: dist,
date: dateNow,
});
console.log('Record added', res.id);
const newRec = {
barangay: bar,
numberOfFamilies: num,
reliefItems: item,
distributedBy: dist,
date: dateNow,
};
this.records = [newRec, ...this.records];
this.barangay.set('');
this.numberOfFamilies.set(null);

this.reliefItems.set('');
this.distributedBy.set('');
this.date.set(new Date().toISOString().slice(0, 10));
} catch (err) {
console.error('Failed to add record', err);
}
}
updateRecord(id: string, newBar: string, newNum: string, newItem:
string, newDisrtibute: string, newDate: Date) {
const reportDoc = doc(this.firestore, `relief_distribution/${id}`);
updateDoc(reportDoc, { barangay: newBar, numberOfFamilies: newNum,
reliefItems: newItem, distributedBy: newDisrtibute, date: newDate });}
async deleteRecord(id: string) {
if (!id) return;
const recordDoc = doc(this.firestore, `relief_distribution/${id}`);
await deleteDoc(recordDoc);
}
async updateRecords(cases: any) {
if (!cases?.id) return;
const reportDoc = doc(this.firestore,
`relief_distribution/${cases.id}`);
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