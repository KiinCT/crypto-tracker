import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { ImageUploadComponent } from './image-upload.component';
import { UploadService } from '../../services/upload.service';

class MockUploadService {
  uploadImage() {
    return of({ url: 'https://cdn.example.com/image.png' });
  }
}

describe('ImageUploadComponent', () => {
  let component: ImageUploadComponent;
  let fixture: ComponentFixture<ImageUploadComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ImageUploadComponent],
      providers: [{ provide: UploadService, useClass: MockUploadService }]
    });

    fixture = TestBed.createComponent(ImageUploadComponent);
    component = fixture.componentInstance;
  });

  it('should reject unsupported mime type', () => {
    const file = new File(['fake'], 'file.txt', { type: 'text/plain' });
    const event = { target: { files: [file] } } as unknown as Event;

    component.onFileSelected(event);

    expect(component.selectedFile).toBeNull();
    expect(component.errorMessage).toContain('Định dạng ảnh không hợp lệ');
  });

  it('should reject files larger than 5MB', () => {
    const oversized = new File([new Uint8Array(6 * 1024 * 1024)], 'big.jpg', { type: 'image/jpeg' });
    const event = { target: { files: [oversized] } } as unknown as Event;

    component.onFileSelected(event);

    expect(component.selectedFile).toBeNull();
    expect(component.errorMessage).toContain('Kích thước ảnh vượt quá 5MB');
  });

  it('should clear all states with clearSelection()', () => {
    component.selectedFile = new File(['a'], 'a.png', { type: 'image/png' });
    component.previewUrl = 'data:image/png;base64,abc';
    component.errorMessage = 'error';
    component.successMessage = 'success';
    component.uploadedUrl = 'https://example.com';

    component.clearSelection();

    expect(component.selectedFile).toBeNull();
    expect(component.previewUrl).toBeNull();
    expect(component.errorMessage).toBeNull();
    expect(component.successMessage).toBeNull();
    expect(component.uploadedUrl).toBeNull();
  });
});
