import { Component } from '@angular/core';
import { UploadService } from '../../services/upload.service';

@Component({
  selector: 'app-image-upload',
  templateUrl: './image-upload.component.html',
  styleUrls: ['./image-upload.component.css']
})
export class ImageUploadComponent {
  readonly maxFileSizeInBytes = 5 * 1024 * 1024;
  readonly allowedMimeTypes = ['image/png', 'image/jpeg', 'image/webp'];

  selectedFile: File | null = null;
  previewUrl: string | null = null;
  errorMessage: string | null = null;
  successMessage: string | null = null;
  uploadedUrl: string | null = null;
  isUploading = false;

  constructor(private readonly uploadService: UploadService) {}

  onFileSelected(event: Event): void {
    this.errorMessage = null;
    this.successMessage = null;
    this.uploadedUrl = null;

    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;

    if (!file) {
      this.clearSelection();
      return;
    }

    if (!this.allowedMimeTypes.includes(file.type)) {
      this.clearSelection();
      this.errorMessage = 'Định dạng ảnh không hợp lệ. Chỉ hỗ trợ PNG, JPEG hoặc WEBP.';
      return;
    }

    if (file.size > this.maxFileSizeInBytes) {
      this.clearSelection();
      this.errorMessage = 'Kích thước ảnh vượt quá 5MB. Vui lòng chọn ảnh nhỏ hơn.';
      return;
    }

    this.selectedFile = file;

    const reader = new FileReader();
    reader.onload = () => {
      this.previewUrl = typeof reader.result === 'string' ? reader.result : null;
    };
    reader.onerror = () => {
      this.errorMessage = 'Không thể đọc file ảnh đã chọn. Vui lòng thử lại.';
      this.clearSelection();
    };
    reader.readAsDataURL(file);
  }

  clearSelection(): void {
    this.selectedFile = null;
    this.previewUrl = null;
    this.errorMessage = null;
    this.successMessage = null;
    this.uploadedUrl = null;
    this.isUploading = false;
  }

  upload(): void {
    if (!this.selectedFile || this.isUploading) {
      return;
    }

    this.errorMessage = null;
    this.successMessage = null;
    this.uploadedUrl = null;
    this.isUploading = true;

    this.uploadService.uploadImage(this.selectedFile).subscribe({
      next: (response) => {
        this.successMessage = 'Tải ảnh lên thành công.';
        this.uploadedUrl = response?.url ?? null;
        this.isUploading = false;
      },
      error: () => {
        this.errorMessage = 'Tải ảnh thất bại. Vui lòng thử lại sau.';
        this.isUploading = false;
      }
    });
  }
}
