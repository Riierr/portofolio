import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export async function generateResumePdf(
  elementId: string,
  fileName: string = 'CV_Muharrir_Rajuddin_SKom.pdf'
): Promise<void> {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error('Elemen CV tidak ditemukan');
  }

  // Simpan style asli sebelum capture
  const originalDisplay = element.style.display;
  const originalTransform = element.style.transform;
  const originalBoxShadow = element.style.boxShadow;

  element.style.display = 'block';
  element.style.transform = 'none';
  element.style.boxShadow = 'none';

  try {
    // Tangkap elemen dengan resolusi tinggi (scale 2.8 untuk ketajaman teks maksimal)
    const canvas = await html2canvas(element, {
      scale: 2.8,
      useCORS: true,
      allowTaint: true,
      logging: false,
      backgroundColor: '#ffffff',
      windowWidth: 794, // Standar lebar A4 pada 96 DPI
      scrollX: 0,
      scrollY: 0,
      x: 0,
      y: 0,
      onclone: (clonedDoc) => {
        const clonedElement = clonedDoc.getElementById(elementId);
        if (clonedElement) {
          // Bersihkan semua transform pada elemen induk agar tidak terdistorsi oleh zoom preview
          let parent = clonedElement.parentElement;
          while (parent && parent !== clonedDoc.body) {
            parent.style.transform = 'none';
            parent.style.scale = '1';
            parent.scrollTop = 0;
            parent.scrollLeft = 0;
            parent = parent.parentElement;
          }

          clonedElement.style.transform = 'none';
          clonedElement.style.width = '794px';
          clonedElement.style.maxWidth = '794px';
          clonedElement.style.minWidth = '794px';
          clonedElement.style.margin = '0 auto';
          clonedElement.style.boxShadow = 'none';
          clonedElement.style.borderRadius = '0';
          clonedElement.style.border = 'none';
        }
      },
    });

    const imgData = canvas.toDataURL('image/jpeg', 0.98);
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidth = pdf.internal.pageSize.getWidth(); // 210 mm
    const pdfHeight = pdf.internal.pageSize.getHeight(); // 297 mm
    const imgWidth = pdfWidth;
    const imgHeight = (canvas.height * pdfWidth) / canvas.width;

    // Jika tinggi hasil render mendekati 1 halaman A4 (selisih toleransi kecil),
    // sesuaikan tinggi agar tepat 1 halaman tanpa menghasilkan halaman kedua yang kosong/terpotong
    if (imgHeight <= pdfHeight * 1.08) {
      pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, Math.min(imgHeight, pdfHeight), undefined, 'FAST');
    } else {
      let heightLeft = imgHeight;
      let position = 0;

      // Tambahkan halaman pertama
      pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
      heightLeft -= pdfHeight;

      // Tambahkan halaman berikutnya jika konten melebihi 1 halaman
      while (heightLeft > 5) {
        position = -(imgHeight - heightLeft);
        pdf.addPage();
        pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight, undefined, 'FAST');
        heightLeft -= pdfHeight;
      }
    }

    pdf.save(fileName);
  } finally {
    // Kembalikan style elemen ke semula
    element.style.display = originalDisplay;
    element.style.transform = originalTransform;
    element.style.boxShadow = originalBoxShadow;
  }
}


