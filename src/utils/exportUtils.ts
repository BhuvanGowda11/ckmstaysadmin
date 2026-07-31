import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { Booking, Settings } from '../types';

/**
 * Download arbitrary array data as a CSV file
 */
export function exportToCSV(filename: string, rows: Record<string, any>[]) {
  if (!rows || rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const csvContent = [
    headers.join(','),
    ...rows.map(row =>
      headers
        .map(header => {
          const val = row[header] === undefined || row[header] === null ? '' : row[header];
          const escaped = ('' + val).replace(/"/g, '""');
          return `"${escaped}"`;
        })
        .join(',')
    )
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Download arbitrary data array as an Excel (.xlsx) file
 */
export function exportToExcel(filename: string, sheetName: string, rows: Record<string, any>[]) {
  if (!rows || rows.length === 0) return;
  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

/**
 * Generate and download a sleek PDF Invoice for a specific Booking
 */
export function generateBookingPDFInvoice(booking: Booking, settings: Settings) {
  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
  const currency = settings.general.currencySymbol || '₹';

  // Brand Header
  doc.setFillColor(15, 23, 42); // slate-900
  doc.rect(0, 0, 210, 40, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(settings.general.siteTitle.toUpperCase(), 15, 20);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(settings.general.tagline || 'Luxury Hospitality Portal', 15, 27);
  doc.text('OFFICIAL TAX INVOICE', 195, 20, { align: 'right' });
  doc.text(`Invoice Date: ${new Date().toLocaleDateString()}`, 195, 27, { align: 'right' });

  // Invoice & Guest Info Section
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('RESERVATION DETAILS', 15, 52);
  doc.text('GUEST INFORMATION', 120, 52);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(`Booking Number: ${booking.bookingNumber}`, 15, 59);
  doc.text(`Item / Property: ${booking.itemName}`, 15, 65);
  doc.text(`Location: ${booking.itemLocation}`, 15, 71);
  doc.text(`Check-In: ${booking.checkInDate}`, 15, 77);
  doc.text(`Check-Out: ${booking.checkOutDate}`, 15, 83);
  doc.text(`Assigned Unit: ${booking.assignedRoomOrVilla || 'Pending Assignment'}`, 15, 89);

  doc.text(`Guest Name: ${booking.customerName}`, 120, 59);
  doc.text(`Email: ${booking.customerEmail}`, 120, 65);
  doc.text(`Phone: ${booking.customerPhone}`, 120, 71);
  doc.text(`Occupancy: ${booking.adultsCount} Adults, ${booking.childrenCount} Children`, 120, 77);
  doc.text(`Payment Status: ${booking.paymentStatus.toUpperCase()}`, 120, 83);
  doc.text(`Payment Method: ${booking.paymentMethod}`, 120, 89);

  // Line Item Table
  const tableData = [
    [
      booking.itemName,
      `${booking.checkInDate} to ${booking.checkOutDate}`,
      `${booking.adultsCount} A, ${booking.childrenCount} C`,
      `${currency}${booking.subtotal.toFixed(2)}`
    ]
  ];

  autoTable(doc, {
    startY: 98,
    head: [['Description / Property', 'Stay Period', 'Guests', 'Amount']],
    body: tableData,
    theme: 'grid',
    headStyles: { fillColor: [30, 41, 59], textColor: [255, 255, 255], fontStyle: 'bold' },
    styles: { fontSize: 9.5 }
  });

  const finalY = (doc as any).lastAutoTable.finalY || 120;

  // Total Summary Box
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Subtotal:`, 130, finalY + 12);
  doc.text(`${currency}${booking.subtotal.toFixed(2)}`, 195, finalY + 12, { align: 'right' });

  doc.text(`Tax / GST:`, 130, finalY + 18);
  doc.text(`${currency}${booking.taxAmount.toFixed(2)}`, 195, finalY + 18, { align: 'right' });

  if (booking.discountAmount > 0) {
    doc.text(`Discount (${booking.couponCodeApplied || 'Special'}):`, 130, finalY + 24);
    doc.text(`-${currency}${booking.discountAmount.toFixed(2)}`, 195, finalY + 24, { align: 'right' });
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  const totalY = booking.discountAmount > 0 ? finalY + 32 : finalY + 26;
  doc.text(`Total Amount:`, 130, totalY);
  doc.text(`${currency}${booking.totalAmount.toFixed(2)}`, 195, totalY, { align: 'right' });

  doc.setFontSize(10);
  doc.setTextColor(16, 185, 129); // green-600
  doc.text(`Amount Paid: ${currency}${booking.amountPaid.toFixed(2)}`, 195, totalY + 8, { align: 'right' });

  // Footer & Terms
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.5);
  doc.text('Thank you for choosing Luxury Stays & Tours.', 105, 270, { align: 'center' });
  doc.text(`${settings.general.siteTitle} | Support: support@luxurystays.com`, 105, 275, { align: 'center' });

  doc.save(`Invoice_${booking.bookingNumber}.pdf`);
}

/**
 * Generate a clean PDF report with tables and summary header
 */
export function generateReportPDF(
  title: string,
  headers: string[],
  rows: (string | number)[][],
  summaryText?: string
) {
  const doc = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });

  doc.setFillColor(30, 41, 59);
  doc.rect(0, 0, 210, 30, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(title.toUpperCase(), 15, 18);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Generated on ${new Date().toLocaleString()}`, 195, 18, { align: 'right' });

  if (summaryText) {
    doc.setTextColor(30, 41, 59);
    doc.setFontSize(10);
    doc.text(summaryText, 15, 38);
  }

  autoTable(doc, {
    startY: summaryText ? 44 : 36,
    head: [headers],
    body: rows.map(row => row.map(cell => String(cell))),
    theme: 'striped',
    headStyles: { fillColor: [15, 23, 42] },
    styles: { fontSize: 8.5 }
  });

  doc.save(`${title.toLowerCase().replace(/\s+/g, '_')}_report.pdf`);
}
