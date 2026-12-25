import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { Islem, IslemService } from './islem.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TableModule, ButtonModule, InputTextModule, SelectModule],
  template: `
    <div style="max-width: 800px; margin: 2rem auto; font-family: sans-serif;">
      <h2>Gelir - Gider Takip</h2>

      <div style="display: flex; gap: 1.5rem; margin-bottom: 1.5rem;">
        <div><b>Gelir:</b> {{ toplamGelir }} TL</div>
        <div><b>Gider:</b> {{ toplamGider }} TL</div>
        <div><b>Bakiye:</b> {{ bakiye }} TL</div>
      </div>

      <div style="display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
        <input pInputText [(ngModel)]="yeni.baslik" placeholder="Açıklama (örn. Market)" />
        <input pInputText type="number" [(ngModel)]="yeni.tutar" placeholder="Tutar" />
        <p-select [options]="turler" [(ngModel)]="yeni.tur" optionLabel="label" optionValue="value" />
        <p-button label="Ekle" (onClick)="kaydet()" />
      </div>

      <p-table [value]="islemler">
        <ng-template #header>
          <tr>
            <th>Başlık</th>
            <th>Tür</th>
            <th>Tutar</th>
            <th>İşlem</th>
          </tr>
        </ng-template>
        <ng-template #body let-row>
          <tr>
            <td>{{ row.baslik }}</td>
            <td>{{ row.tur }}</td>
            <td>{{ row.tutar }} TL</td>
            <td><p-button label="Sil" severity="danger" (onClick)="sil(row.id)" /></td>
          </tr>
        </ng-template>
      </p-table>
    </div>
  `
})
export class App implements OnInit {
  islemler: Islem[] = [];
  turler = [
    { label: 'Gelir', value: 'Gelir' },
    { label: 'Gider', value: 'Gider' }
  ];
  yeni: Islem = { baslik: '', tutar: 0, tur: 'Gider' };

  constructor(private service: IslemService) {}

  ngOnInit() {
    this.yukle();
  }

  yukle() {
    this.service.listele().subscribe(data => (this.islemler = data));
  }

  kaydet() {
    if (!this.yeni.baslik || this.yeni.tutar <= 0) return;
    this.service.ekle(this.yeni).subscribe(() => {
      this.yeni = { baslik: '', tutar: 0, tur: 'Gider' };
      this.yukle();
    });
  }

  sil(id?: number) {
    if (!id) return;
    this.service.sil(id).subscribe(() => this.yukle());
  }

  get toplamGelir() {
    return this.islemler.filter(x => x.tur === 'Gelir').reduce((a, b) => a + b.tutar, 0);
  }

  get toplamGider() {
    return this.islemler.filter(x => x.tur === 'Gider').reduce((a, b) => a + b.tutar, 0);
  }

  get bakiye() {
    return this.toplamGelir - this.toplamGider;
  }
}